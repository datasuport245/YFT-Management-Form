const GOOGLE_APPS_SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL;

export const runtime = "nodejs";

type UploadedFile = {
  fieldName: string;
  fileName: string;
  mimeType: string;
  data: string;
};

export async function GET() {
  if (!GOOGLE_APPS_SCRIPT_URL) {
    return Response.json(
      { error: "Google Sheet integration is not configured on the server." },
      { status: 503 }
    );
  }

  try {
    const googleResponse = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: "GET",
      cache: "no-store",
    });
    const responseData = await googleResponse.json().catch(() => ({}));

    if (!googleResponse.ok || responseData.ok === false || !responseData.srNo) {
      return Response.json(
        { error: responseData.error || "Unable to get the next serial number." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true, srNo: responseData.srNo });
  } catch (error) {
    console.error("Unable to get next supplier serial number", error);
    return Response.json(
      { error: "Unable to get the next serial number." },
      { status: 502 }
    );
  }
}

export async function POST(request: Request) {
  if (!GOOGLE_APPS_SCRIPT_URL) {
    return Response.json(
      { error: "Google Sheet integration is not configured on the server." },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const formValue = formData.get("form");

    if (typeof formValue !== "string") {
      return Response.json({ error: "Form data is missing." }, { status: 400 });
    }

    const files: UploadedFile[] = [];
    for (const [fieldName, value] of formData.entries()) {
      if (!(value instanceof File)) continue;

      const bytes = new Uint8Array(await value.arrayBuffer());
      let binary = "";
      for (let index = 0; index < bytes.length; index += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
      }

      files.push({
        fieldName,
        fileName: value.name,
        mimeType: value.type || "application/octet-stream",
        data: btoa(binary),
      });
    }

    const googleResponse = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ form: JSON.parse(formValue), files }),
      cache: "no-store",
    });

    const responseText = await googleResponse.text();
    let responseData: { ok?: boolean; error?: string; srNo?: string } = {};
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = { ok: googleResponse.ok };
    }

    if (!googleResponse.ok || responseData.ok === false) {
      return Response.json(
        { error: responseData.error || "Google Sheet submission failed." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true, srNo: responseData.srNo });
  } catch (error) {
    console.error("Supplier submission failed", error);
    return Response.json(
      { error: "Unable to submit the supplier form. Please try again." },
      { status: 500 }
    );
  }
}
