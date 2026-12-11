const PINCODE_RESOURCE_ID = "5c2f62fe-5afa-4119-a499-fec9d604d5bd";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const apiKey = process.env.DATA_GOV_API_KEY;
  const pincode = new URL(request.url).searchParams.get("pincode")?.trim();

  if (!apiKey) {
    return Response.json(
      { error: "Pincode lookup is not configured on the server." },
      { status: 503 }
    );
  }

  if (!/^\d{6}$/.test(pincode || "")) {
    return Response.json({ error: "Enter a valid 6-digit pincode." }, { status: 400 });
  }

  try {
    const apiUrl = new URL(`https://api.data.gov.in/resource/${PINCODE_RESOURCE_ID}`);
    apiUrl.searchParams.set("api-key", apiKey);
    apiUrl.searchParams.set("format", "json");
    apiUrl.searchParams.set("filters[pincode]", pincode as string);
    apiUrl.searchParams.set("limit", "20");

    const response = await fetch(apiUrl, { cache: "no-store" });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return Response.json(
        { error: payload.error || "Pincode service is unavailable." },
        { status: 502 }
      );
    }

    const records = Array.isArray(payload.records) ? payload.records : [];
    if (records.length === 0) {
      return Response.json({ error: "No location found for this pincode." }, { status: 404 });
    }

    const cleanCityName = (value: unknown) =>
      String(value || "")
        .replace(/\s+(S\.?\s*O|H\.?\s*O|B\.?\s*O|G\.?\s*P\.?\s*O)\.?$/i, "")
        .trim();
    const officeNames: string[] = Array.from(
      new Set(
        records
          .map((record: Record<string, string>) =>
            cleanCityName(
              record.officename || record.Officename || record.Districtname ||
                record.districtname || record.district
            )
          )
          .filter(Boolean)
      )
    );
    const stateRecord = records[0];
    const district = cleanCityName(
      stateRecord.Districtname || stateRecord.districtname || stateRecord.district
    );
    const hasDistrictOffice = officeNames.some(
      (officeName) => officeName.toLowerCase() === district.toLowerCase()
    );
    const cities = hasDistrictOffice ? [district] : officeNames;
    const city = cities[0];
    const state =
      stateRecord.statename || stateRecord.StateName || stateRecord.state;
    if (!city || !state) {
      return Response.json(
        { error: "Location details are unavailable for this pincode." },
        { status: 404 }
      );
    }

    return Response.json({ ok: true, city, cities, state });
  } catch (error) {
    console.error("Pincode lookup failed", error);
    return Response.json({ error: "Unable to fetch pincode details." }, { status: 502 });
  }
}
