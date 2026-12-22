"use client";

import React, { useEffect, useRef, useState } from "react";
import PrintableSupplierPdf from "@/components/PrintableSupplierPdf";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Download,
  Eye,
  Info,
  Pencil,
  RotateCcw,
  Send,
  X,
} from "lucide-react";

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB

const INDUSTRY_OPTIONS = [
  "Manufacturing",
  "Precision Machining",
  "Casting & Forging",
  "Sheet Metal & Fabrication",
  "Electrical & Electronics",
  "Raw Material Supplier",
  "Surface Treatment & Coating",
  "Packaging & Logistics",
  "Trading / Distributor",
  "Service Provider",
  "Other",
];

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Jammu and Kashmir",
  "Ladakh",
  "Puducherry",
];

const YES_NO_OPTIONS = ["No", "Yes"];

const WORKING_HOURS_OPTIONS = ["Shift A", "Shift A&B"];

const DESIGNATION_OPTIONS = [
  "Owner",
  "MD",
  "CEO",
  "General Manager",
  "Plant Head",
  "Quality Head",
  "Manager",
];

const OTHER_INFO_OPTIONS = [
  "None",
  "ISO 9001 Certified",
  "IATF 16949 Certified",
  "ISO 14001 / OHSAS Certified",
  "MSME Registered",
  "Export Oriented Unit",
  "Other (Specify in remarks)",
];

interface SupplierFormState {
  srNo: string;
  supplierName: string;
  address: string;
  addressCity: string;
  addressState: string;
  addressPincode: string;
  phoneWorks: string;
  phoneHeadOffice: string;
  email1: string;
  email2: string;
  contactPerson: string;
  designation: string;
  contactPhone: string;
  workingHours: string;
  natureOfIndustry: string;
  natureOfIndustryOther: string;
  yearOfEstablishment: string;
  turnOver: string;
  salesTaxNoDate: string;
  gstNoDate: string;
  eccNo: string;
  ssiRegnNoDate: string;
  majorCustomer1: string;
  majorCustomer2: string;
  majorCustomer3: string;
  majorCustomer4: string;
  paymentTerms: string;
  inspectionFacilitiesDetails: string;
  materialTestingDetails: string;
  capacity: string;
  processCapability: string;
  minimumBatchSize: string;
  customerComplaint: string;
  internalRejectionPpm: string;
  hazardousCertificate: string;
  objectionToVisit: string;
  otherInformation: string;
  customerEmail: string;
}

type FileFieldKey =
  | "inspectionFacilitiesAttachment"
  | "materialTestingAttachment"
  | "companyProfileAttachment";

const REQUIRED_TEXT_FIELDS: Array<{
  key: keyof SupplierFormState;
  label: string;
}> = [
  { key: "supplierName", label: "Supplier Name" },
  { key: "address", label: "Address" },
  { key: "addressCity", label: "City" },
  { key: "addressState", label: "Supplier Address State" },
  { key: "addressPincode", label: "Pincode" },
  { key: "phoneWorks", label: "Phone No. (Works)" },
  { key: "phoneHeadOffice", label: "Phone No. (Head Office)" },
  { key: "email1", label: "Email - 1" },
  { key: "email2", label: "Email - 2" },
  { key: "contactPerson", label: "Contact Person" },
  { key: "designation", label: "Designation" },
  { key: "contactPhone", label: "Phone No." },
  { key: "workingHours", label: "Working Hours" },
  { key: "natureOfIndustry", label: "Nature of Industry" },
  { key: "yearOfEstablishment", label: "Year of Establishment" },
  { key: "turnOver", label: "Turn Over" },
  { key: "salesTaxNoDate", label: "Sales Tax No. & Date" },
  { key: "gstNoDate", label: "GST No. & Date" },
  { key: "eccNo", label: "ECC No." },
  { key: "ssiRegnNoDate", label: "SSI Regn. No. & Date" },
  { key: "majorCustomer1", label: "Major Customer 1" },
  { key: "majorCustomer2", label: "Major Customer 2" },
  { key: "majorCustomer3", label: "Major Customer 3" },
  { key: "majorCustomer4", label: "Major Customer 4" },
  { key: "paymentTerms", label: "Payment Terms" },
  { key: "inspectionFacilitiesDetails", label: "Inspection Facilities (Details)" },
  { key: "materialTestingDetails", label: "Material Testing Facilities (Details)" },
  { key: "capacity", label: "Capacity" },
  { key: "processCapability", label: "Process Capability" },
  { key: "minimumBatchSize", label: "Minimum Batch Size" },
  { key: "customerComplaint", label: "Customer Complaint" },
  { key: "internalRejectionPpm", label: "Internal Rejection PPM" },
  { key: "hazardousCertificate", label: "Hazardous & Toxic Material Certificate" },
  { key: "objectionToVisit", label: "Any Objection to Customer Visit?" },
  { key: "otherInformation", label: "Any Other Information?" },
  { key: "customerEmail", label: "Customer Email" },
];

const REQUIRED_FILE_FIELDS: Array<{ key: FileFieldKey; label: string }> = [
  {
    key: "inspectionFacilitiesAttachment",
    label: "Inspection Facilities (Attachment)",
  },
  {
    key: "materialTestingAttachment",
    label: "Material Testing Facilities (Attachment)",
  },
  { key: "companyProfileAttachment", label: "Company Profile Attachment" },
];

const EMAIL_FIELDS: Array<{ key: keyof SupplierFormState; label: string }> = [
  { key: "email1", label: "Email - 1" },
  { key: "email2", label: "Email - 2" },
  { key: "customerEmail", label: "Customer Email" },
];

const formatSrNo = (index: number) => `YY/26-${index}`;

const formatDateForDisplay = (value: string) => {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return match ? `${match[3]}-${match[2]}-${match[1]}` : value;
};

const formatDateInput = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
};

const toIsoDate = (value: string) => {
  const match = value.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  return match ? `${match[3]}-${match[2]}-${match[1]}` : value;
};

const INITIAL_FORM_STATE: SupplierFormState = {
  srNo: formatSrNo(1),
  supplierName: "",
  address: "",
  addressCity: "",
  addressState: "",
  addressPincode: "",
  phoneWorks: "",
  phoneHeadOffice: "",
  email1: "",
  email2: "",
  contactPerson: "",
  designation: "",
  contactPhone: "",
  workingHours: "",
  natureOfIndustry: "",
  natureOfIndustryOther: "",
  yearOfEstablishment: "",
  turnOver: "",
  salesTaxNoDate: "",
  gstNoDate: "",
  eccNo: "",
  ssiRegnNoDate: "",
  majorCustomer1: "",
  majorCustomer2: "",
  majorCustomer3: "",
  majorCustomer4: "",
  paymentTerms: "",
  inspectionFacilitiesDetails: "",
  materialTestingDetails: "",
  capacity: "",
  processCapability: "",
  minimumBatchSize: "",
  customerComplaint: "",
  internalRejectionPpm: "",
  hazardousCertificate: "",
  objectionToVisit: "",
  otherInformation: "",
  customerEmail: "",
};

const baseInputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-[#124e66] focus:outline-none focus:ring-2 focus:ring-[#124e66]/20";

function getInputClass(error?: string) {
  return error
    ? `${baseInputClass} border-red-400 focus:border-red-500 focus:ring-red-200`
    : baseInputClass;
}

function SectionCard({
  id,
  stepLabel,
  title,
  subtitle,
  children,
}: {
  id: string;
  stepLabel: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="print-card overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#f2f6f9] px-5 py-3">
        <div>
          <h2
            id={`${id}-heading`}
            className="text-sm font-bold tracking-tight text-[#0d3b52]"
          >
            {title}
          </h2>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
        <span className="rounded-full border border-[#124e66]/20 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#124e66]">
          {stepLabel}
        </span>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function HintBox({ id, text }: { id: string; text: string }) {
  return (
    <div
      id={id}
      className="mt-1.5 flex items-start gap-1.5 rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-[11px] leading-snug text-slate-600"
    >
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#124e66]" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

function FieldWrapper({
  id,
  label,
  hint,
  required = true,
  error,
  fullWidth,
  badge,
  hasValue: hasValueOverride,
  children,
}: {
  id: string;
  label: string;
  hint: string;
  required?: boolean;
  error?: string;
  fullWidth?: boolean;
  badge?: string;
  hasValue?: boolean;
  children: React.ReactNode;
}) {
  const child = React.Children.only(children);
  const childValue = React.isValidElement<{ value?: unknown }>(child)
    ? child.props.value
    : undefined;
  const derivedHasValue =
    typeof childValue === "string"
      ? childValue.trim().length > 0
      : childValue !== undefined && childValue !== null;
  const hasValue = hasValueOverride ?? derivedHasValue;

  return (
    <div className={fullWidth ? "md:col-span-2" : ""}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-xs font-semibold text-slate-700"
        >
          {label}
          {required && (
            <span className="ml-1 text-red-600" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {badge && (
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
            {badge}
          </span>
        )}
      </div>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : !hasValue ? (
        <HintBox id={`${id}-hint`} text={hint} />
      ) : null}
    </div>
  );
}

function FileAttachmentField({
  id,
  name,
  label,
  hint,
  file,
  error,
  inputRef,
  onChange,
}: {
  id: string;
  name: FileFieldKey;
  label: string;
  hint: string;
  file: File | null;
  error?: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onChange: (name: FileFieldKey, file: File | null) => void;
}) {
  return (
    <FieldWrapper
      id={id}
      label={label}
      hint={hint}
      required
      error={error}
      badge="Max 8 MB"
      hasValue={Boolean(file)}
    >
      <div
        className={`flex items-center gap-2 rounded-md border bg-white px-2.5 py-1.5 focus-within:ring-2 ${
          error
            ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-200"
            : "border-slate-300 focus-within:border-[#124e66] focus-within:ring-[#124e66]/20"
        }`}
      >
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="file"
          required
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : `${id}-hint`}
          onChange={(e) => onChange(name, e.target.files?.[0] ?? null)}
          className="block w-full text-xs text-slate-600 file:mr-3 file:cursor-pointer file:rounded file:border file:border-slate-300 file:bg-slate-100 file:px-2.5 file:py-1 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-200"
        />
        {file && (
          <span className="shrink-0 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
            {(file.size / (1024 * 1024)).toFixed(2)} MB
          </span>
        )}
      </div>
    </FieldWrapper>
  );
}

export default function SupplierRegistrationForm() {
  const [serialIndex, setSerialIndex] = useState(1);
  const [isCurrentSaved, setIsCurrentSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [pincodeLookup, setPincodeLookup] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [pincodeLookupTrigger, setPincodeLookupTrigger] = useState(0);
  const [cityOptions, setCityOptions] = useState<string[]>([]);
  const [form, setForm] = useState<SupplierFormState>(INITIAL_FORM_STATE);
  const [files, setFiles] = useState<Record<FileFieldKey, File | null>>({
    inspectionFacilitiesAttachment: null,
    materialTestingAttachment: null,
    companyProfileAttachment: null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetch("/api/supplier-submissions", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || "Unable to get serial number.");
        return result as { srNo?: string };
      })
      .then((result) => {
        const match = result.srNo?.match(/-(\d+)$/);
        if (!isMounted || !result.srNo || !match) return;

        setSerialIndex(Number(match[1]));
        setForm((current) => ({ ...current, srNo: result.srNo as string }));
      })
      .catch(() => {
        // Keep the initial value as a fallback if the Sheet is temporarily unavailable.
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const pincode = form.addressPincode;
    if (pincode.length !== 6) {
      setPincodeLookup("idle");
      setCityOptions([]);
      return;
    }

    const controller = new AbortController();
    setPincodeLookup("loading");
    setCityOptions([]);
    fetch(`/api/pincode?pincode=${pincode}`, { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || "Location not found.");
        return result as { city: string; cities?: string[]; state: string };
      })
      .then((result) => {
        const cities = result.cities?.length ? result.cities : [result.city];
        setCityOptions(cities);
        const matchedState = INDIAN_STATES.find(
          (stateName) =>
            stateName.trim().toLowerCase() === result.state.trim().toLowerCase()
        );

        setForm((current) => ({
          ...current,
          addressCity: cities.length === 1 ? cities[0] : "",
          addressState: matchedState || current.addressState,
        }));
        setPincodeLookup("success");
      })
      .catch((error) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setPincodeLookup("error");
      });

    return () => controller.abort();
  }, [form.addressPincode, pincodeLookupTrigger]);

  const inspectionFileRef = useRef<HTMLInputElement | null>(null);
  const materialFileRef = useRef<HTMLInputElement | null>(null);
  const profileFileRef = useRef<HTMLInputElement | null>(null);
  const establishmentDatePickerRef = useRef<HTMLInputElement | null>(null);

  const handleFieldChange = (
    key: keyof SupplierFormState,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "natureOfIndustry" && value !== "Other"
        ? { natureOfIndustryOther: "" }
        : {}),
    }));
    if (isCurrentSaved) {
      setIsCurrentSaved(false);
    }
    if (errors[key] || (key === "natureOfIndustry" && errors.natureOfIndustryOther)) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        if (key === "natureOfIndustry" && value !== "Other") {
          delete next.natureOfIndustryOther;
        }
        return next;
      });
    }
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleFileChange = (key: FileFieldKey, file: File | null) => {
    if (isCurrentSaved) {
      setIsCurrentSaved(false);
    }
    if (file && file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        [key]: `File "${file.name}" exceeds the 8 MB limit.`,
      }));
      setFiles((prev) => ({ ...prev, [key]: null }));
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setFiles((prev) => ({ ...prev, [key]: file }));
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    for (const { key, label } of REQUIRED_TEXT_FIELDS) {
      if (!form[key].trim()) {
        nextErrors[key] = `${label} is required.`;
      }
    }

    if (
      form.natureOfIndustry === "Other" &&
      !form.natureOfIndustryOther.trim()
    ) {
      nextErrors.natureOfIndustryOther = "Please specify Nature of Industry.";
    }

    for (const { key, label } of EMAIL_FIELDS) {
      const value = form[key].trim();
      if (value && !emailPattern.test(value)) {
        nextErrors[key] = `Enter a valid ${label} address.`;
      }
    }

    const pincode = form.addressPincode.trim();
    if (pincode && !/^\d{6}$/.test(pincode)) {
      nextErrors.addressPincode = "Enter a valid 6-digit Pincode.";
    }

    for (const { key, label } of REQUIRED_FILE_FIELDS) {
      if (!files[key]) {
        nextErrors[key] = `${label} is required.`;
      }
    }

    setErrors(nextErrors);
    const firstErrorKey = Object.keys(nextErrors)[0];
    if (firstErrorKey) {
      requestAnimationFrame(() => {
        const firstErrorField = document.getElementById(firstErrorKey);
        if (!firstErrorField) return;

        firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
        if (firstErrorField instanceof HTMLElement) {
          firstErrorField.focus({ preventScroll: true });
        }
      });
    }

    return !firstErrorKey;
  };

  const handleViewPreview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatusMessage({
        type: "error",
        text: "All fields and attachments are mandatory. Please complete the highlighted fields before viewing.",
      });
      return;
    }

    setStatusMessage(null);
    setIsPreviewOpen(true);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const resolvedForm = {
        ...form,
        natureOfIndustry:
          form.natureOfIndustry === "Other"
            ? form.natureOfIndustryOther.trim()
            : form.natureOfIndustry,
      };
      const submission = new FormData();
      submission.append("form", JSON.stringify(resolvedForm));
      Object.entries(files).forEach(([key, file]) => {
        if (file) submission.append(key, file, file.name);
      });

      const response = await fetch("/api/supplier-submissions", {
        method: "POST",
        body: submission,
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Submission failed.");
      }

      if (result.srNo) {
        const match = result.srNo.match(/-(\d+)$/);
        if (match) setSerialIndex(Number(match[1]));
        setForm((current) => ({ ...current, srNo: result.srNo }));
      }

      setIsCurrentSaved(true);
      setIsPreviewOpen(true);
      setStatusMessage({
        type: "success",
        text: `Supplier "${form.supplierName.trim()}" (${form.srNo}) submitted successfully. You can now download the PDF.`,
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Unable to submit the form. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClear = () => {
    const nextIndex = isCurrentSaved ? serialIndex + 1 : serialIndex;
    setSerialIndex(nextIndex);
    setIsCurrentSaved(false);
    setIsPreviewOpen(false);
    setForm({ ...INITIAL_FORM_STATE, srNo: formatSrNo(nextIndex) });
    setFiles({
      inspectionFacilitiesAttachment: null,
      materialTestingAttachment: null,
      companyProfileAttachment: null,
    });
    setErrors({});
    setStatusMessage(null);

    if (inspectionFileRef.current) inspectionFileRef.current.value = "";
    if (materialFileRef.current) materialFileRef.current.value = "";
    if (profileFileRef.current) profileFileRef.current.value = "";
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <>
      <div className="no-print min-h-screen bg-[#eef2f6] pb-12">
      {/* Top Banner Header */}
      <header className="bg-gradient-to-r from-[#0b2f44] via-[#124e66] to-[#1a6882] px-4 py-5 text-white shadow-md print:bg-white print:text-slate-900 print:border-b print:border-slate-300">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 sm:flex-row sm:items-center">
          {/* Company Logo & Address */}
          <div className="flex flex-col items-center gap-3.5 text-center sm:flex-row sm:items-center sm:text-left">
            <div className="shrink-0 overflow-hidden rounded-lg border border-white/25 bg-white p-1 shadow-sm">
              <img
                src="/logo.jpg"
                alt="Yathartha Yantra Udyog Logo"
                className="h-14 w-14 object-contain sm:h-16 sm:w-16"
              />
            </div>
            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-white uppercase sm:text-base print:text-slate-900">
                Yathartha Yantra Udyog
              </p>
              <address className="mt-1 not-italic text-xs leading-relaxed text-sky-100/90 print:text-slate-600">
                Plot No-2, IDC Industrial Area, Hisar Road,
                <br />
                Rohtak - 124001, Haryana, INDIA
              </address>
            </div>
          </div>

          {/* Form Title & Serial Tag */}
          <div className="flex flex-col items-center sm:items-end">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Supplier Registration Form
            </h1>
            <span className="mt-1.5 inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-0.5 text-xs font-semibold tracking-wide text-sky-50 print:border-slate-300 print:bg-slate-100 print:text-slate-800">
              Sr. No.: {form.srNo}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-6 max-w-4xl px-4">
        {/* Top Guidance Hint Banner */}
        <div className="no-print mb-5 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/90 px-4 py-3 text-xs text-sky-950 shadow-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#124e66]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#0d3b52]">
              Form Guidelines
            </p>
            <p className="mt-0.5 text-slate-700">
              All columns and attachments marked with{" "}
              <span className="font-bold text-red-600">*</span> are mandatory to
              fill.
            </p>
          </div>
        </div>

        {/* Status Feedback */}
        {statusMessage && (
          <div
            role="status"
            className={`no-print mb-5 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-sm ${
              statusMessage.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {statusMessage.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        <form
          onSubmit={handleViewPreview}
          noValidate
          autoComplete="off"
          className="space-y-5"
        >
          {/* Section 1: Registration Details */}
          <SectionCard
            id="section-registration"
            stepLabel="Section 1 of 5"
            title="Registration Details"
            subtitle="Basic supplier identification, address, and communication details"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldWrapper
                id="srNo"
                label="Sr. No."
                hint="Auto-assigned registration serial number (YY/26-1, YY/26-2, ...)."
                required={false}
                // badge="Auto"
              >
                <input
                  id="srNo"
                  name="srNo"
                  type="text"
                  readOnly
                  value={form.srNo}
                  aria-describedby="srNo-hint"
                  className="w-full cursor-not-allowed rounded-md border border-emerald-200 bg-[#e8f4ea] px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none"
                />
              </FieldWrapper>

              <FieldWrapper
                id="supplierName"
                label="Supplier Name"
                hint="Enter the full registered legal name of the supplier company."
                error={errors.supplierName}
              >
                <input
                  id="supplierName"
                  name="supplierName"
                  type="text"
                  autoComplete="off"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.supplierName)}
                  aria-describedby={
                    errors.supplierName ? "supplierName-error" : "supplierName-hint"
                  }
                  placeholder="e.g., Precision Engineering Pvt. Ltd."
                  value={form.supplierName}
                  onChange={(e) => handleFieldChange("supplierName", e.target.value)}
                  className={getInputClass(errors.supplierName)}
                />
              </FieldWrapper>

              <div className="md:col-span-2 rounded-lg border border-slate-200 bg-slate-50/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wide text-[#0d3b52] uppercase">
                    Supplier Address
                  </span>
                  <span className="text-[11px] text-slate-500">
                    All address fields are mandatory
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FieldWrapper
                    id="address"
                    label="Address"
                    hint="Enter the complete supplier address, including building, plot, street, area, or landmark details."
                    error={errors.address}
                    fullWidth
                  >
                    <textarea
                      id="address"
                      name="address"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={
                        errors.address ? "address-error" : "address-hint"
                      }
                      placeholder="e.g., Plot No. J-42, MIDC Bhosari, Sector 7, Near Telephone Exchange"
                      value={form.address}
                      onChange={(e) =>
                        handleFieldChange("address", e.target.value)
                      }
                      className={`${getInputClass(errors.address)} min-h-24 resize-y`}
                    />
                  </FieldWrapper>

                  <FieldWrapper
                    id="addressCity"
                    label="City"
                    hint="Enter city or town name."
                    error={errors.addressCity}
                  >
                    {cityOptions.length > 0 ? (
                      <select
                        id="addressCity"
                        name="addressCity"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.addressCity)}
                        aria-describedby={
                          errors.addressCity
                            ? "addressCity-error"
                            : "addressCity-hint"
                        }
                        value={form.addressCity}
                        onChange={(e) =>
                          handleFieldChange("addressCity", e.target.value)
                        }
                        className={getInputClass(errors.addressCity)}
                      >
                        {cityOptions.length > 1 && (
                          <option value="">Select city / village</option>
                        )}
                        {cityOptions.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id="addressCity"
                        name="addressCity"
                        type="text"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.addressCity)}
                        aria-describedby={
                          errors.addressCity
                            ? "addressCity-error"
                            : "addressCity-hint"
                        }
                        placeholder="e.g., Pune"
                        value={form.addressCity}
                        onChange={(e) =>
                          handleFieldChange("addressCity", e.target.value)
                        }
                        className={getInputClass(errors.addressCity)}
                      />
                    )}
                  </FieldWrapper>

                  <FieldWrapper
                    id="addressState"
                    label="State"
                    hint="Select the state/UT for the supplier address."
                    error={errors.addressState}
                  >
                    <select
                      id="addressState"
                      name="addressState"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.addressState)}
                      aria-describedby={
                        errors.addressState
                          ? "addressState-error"
                          : "addressState-hint"
                      }
                      value={form.addressState}
                      onChange={(e) =>
                        handleFieldChange("addressState", e.target.value)
                      }
                      className={getInputClass(errors.addressState)}
                    >
                      <option value="">Select</option>
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </FieldWrapper>

                  <FieldWrapper
                    id="addressPincode"
                    label="Pincode"
                      hint={
                        pincodeLookup === "loading"
                          ? "Fetching city and state..."
                          : pincodeLookup === "success"
                            ? "City and state filled automatically."
                            : pincodeLookup === "error"
                              ? "Location not found. Enter city and state manually."
                              : "Enter 6-digit postal PIN code."
                      }
                    error={errors.addressPincode}
                  >
                    <input
                      id="addressPincode"
                      name="addressPincode"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.addressPincode)}
                      aria-describedby={
                        errors.addressPincode
                          ? "addressPincode-error"
                          : "addressPincode-hint"
                      }
                      placeholder="e.g., 411026"
                      value={form.addressPincode}
                      onChange={(e) =>
                        handleFieldChange(
                          "addressPincode",
                          e.target.value.replace(/\D/g, "").slice(0, 6)
                        )
                      }
                      onKeyDown={(e) => {
                        if (e.key !== "Enter") return;

                        e.preventDefault();
                        if (e.currentTarget.value.length === 6) {
                          setPincodeLookupTrigger((current) => current + 1);
                        }
                      }}
                      className={getInputClass(errors.addressPincode)}
                    />
                  </FieldWrapper>
                </div>
              </div>

              <FieldWrapper
                id="phoneWorks"
                label="Phone No. (Works)"
                hint="Factory / plant landline or mobile number with STD/country code."
                error={errors.phoneWorks}
              >
                <input
                  id="phoneWorks"
                  name="phoneWorks"
                  type="tel"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.phoneWorks)}
                  aria-describedby={
                    errors.phoneWorks ? "phoneWorks-error" : "phoneWorks-hint"
                  }
                  placeholder="e.g., +91 20 2712 3456"
                  value={form.phoneWorks}
                  onChange={(e) => handleFieldChange("phoneWorks", e.target.value)}
                  className={getInputClass(errors.phoneWorks)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="phoneHeadOffice"
                label="Phone No. (Head Office)"
                hint="Corporate or registered office telephone number."
                error={errors.phoneHeadOffice}
              >
                <input
                  id="phoneHeadOffice"
                  name="phoneHeadOffice"
                  type="tel"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.phoneHeadOffice)}
                  aria-describedby={
                    errors.phoneHeadOffice
                      ? "phoneHeadOffice-error"
                      : "phoneHeadOffice-hint"
                  }
                  placeholder="e.g., +91 22 4001 7890"
                  value={form.phoneHeadOffice}
                  onChange={(e) =>
                    handleFieldChange("phoneHeadOffice", e.target.value)
                  }
                  className={getInputClass(errors.phoneHeadOffice)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="email1"
                label="Email - 1"
                hint="Primary official company email for RFQ and PO communication."
                error={errors.email1}
              >
                <input
                  id="email1"
                  name="email1"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.email1)}
                  aria-describedby={errors.email1 ? "email1-error" : "email1-hint"}
                  placeholder="e.g., sales@supplier.com"
                  value={form.email1}
                  onChange={(e) => handleFieldChange("email1", e.target.value)}
                  className={getInputClass(errors.email1)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="email2"
                label="Email - 2"
                hint="Secondary or alternate official email address."
                error={errors.email2}
              >
                <input
                  id="email2"
                  name="email2"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.email2)}
                  aria-describedby={errors.email2 ? "email2-error" : "email2-hint"}
                  placeholder="e.g., accounts@supplier.com"
                  value={form.email2}
                  onChange={(e) => handleFieldChange("email2", e.target.value)}
                  className={getInputClass(errors.email2)}
                />
              </FieldWrapper>
            </div>
          </SectionCard>

          {/* Section 2: Contact Person */}
          <SectionCard
            id="section-contact"
            stepLabel="Section 2 of 5"
            title="Contact Person"
            subtitle="Primary point of contact for coordination and follow-ups"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldWrapper
                id="contactPerson"
                label="Contact Person"
                hint="Full name of the authorized representative."
                error={errors.contactPerson}
              >
                <input
                  id="contactPerson"
                  name="contactPerson"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.contactPerson)}
                  aria-describedby={
                    errors.contactPerson
                      ? "contactPerson-error"
                      : "contactPerson-hint"
                  }
                  placeholder="e.g., Rajesh Sharma"
                  value={form.contactPerson}
                  onChange={(e) => handleFieldChange("contactPerson", e.target.value)}
                  className={getInputClass(errors.contactPerson)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="designation"
                label="Designation"
                hint="Select a designation from the list or type manually."
                error={errors.designation}
              >
                <input
                  id="designation"
                  name="designation"
                  type="text"
                  list="designation-options"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.designation)}
                  aria-describedby={
                    errors.designation ? "designation-error" : "designation-hint"
                  }
                  placeholder="Select or type designation (e.g., Manager)"
                  value={form.designation}
                  onChange={(e) => handleFieldChange("designation", e.target.value)}
                  className={getInputClass(errors.designation)}
                />
              </FieldWrapper>
              <datalist id="designation-options">
                {DESIGNATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} />
                ))}
              </datalist>

              <FieldWrapper
                id="contactPhone"
                label="Phone No."
                hint="Direct mobile or extension number of the contact person."
                error={errors.contactPhone}
              >
                <input
                  id="contactPhone"
                  name="contactPhone"
                  type="tel"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.contactPhone)}
                  aria-describedby={
                    errors.contactPhone ? "contactPhone-error" : "contactPhone-hint"
                  }
                  placeholder="e.g., +91 98765 43210"
                  value={form.contactPhone}
                  onChange={(e) => handleFieldChange("contactPhone", e.target.value)}
                  className={getInputClass(errors.contactPhone)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="workingHours"
                label="Working Hours"
                hint="Select applicable working hours shift."
                error={errors.workingHours}
              >
                <select
                  id="workingHours"
                  name="workingHours"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.workingHours)}
                  aria-describedby={
                    errors.workingHours ? "workingHours-error" : "workingHours-hint"
                  }
                  value={form.workingHours}
                  onChange={(e) => handleFieldChange("workingHours", e.target.value)}
                  className={getInputClass(errors.workingHours)}
                >
                  <option value="">Select</option>
                  {WORKING_HOURS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </FieldWrapper>
            </div>
          </SectionCard>

          {/* Section 3: Company Details */}
          <SectionCard
            id="section-company"
            stepLabel="Section 3 of 5"
            title="Company Details"
            subtitle="Statutory registrations, turnover, and classification"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldWrapper
                id="natureOfIndustry"
                label="Nature of Industry"
                hint="Select the category that best describes your core business."
                error={errors.natureOfIndustry}
              >
                <select
                  id="natureOfIndustry"
                  name="natureOfIndustry"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.natureOfIndustry)}
                  aria-describedby={
                    errors.natureOfIndustry
                      ? "natureOfIndustry-error"
                      : "natureOfIndustry-hint"
                  }
                  value={form.natureOfIndustry}
                  onChange={(e) =>
                    handleFieldChange("natureOfIndustry", e.target.value)
                  }
                  className={getInputClass(errors.natureOfIndustry)}
                >
                  <option value="">Select</option>
                  {INDUSTRY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </FieldWrapper>

              {form.natureOfIndustry === "Other" && (
                <FieldWrapper
                  id="natureOfIndustryOther"
                  label="Specify Nature of Industry"
                  hint="Please manually enter your nature of industry."
                  error={errors.natureOfIndustryOther}
                >
                  <input
                    id="natureOfIndustryOther"
                    name="natureOfIndustryOther"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.natureOfIndustryOther)}
                    aria-describedby={
                      errors.natureOfIndustryOther
                        ? "natureOfIndustryOther-error"
                        : "natureOfIndustryOther-hint"
                    }
                    placeholder="e.g., Rubber & Plastic Moulding"
                    value={form.natureOfIndustryOther}
                    onChange={(e) =>
                      handleFieldChange("natureOfIndustryOther", e.target.value)
                    }
                    className={getInputClass(errors.natureOfIndustryOther)}
                  />
                </FieldWrapper>
              )}

              <FieldWrapper
                id="yearOfEstablishment"
                label="Date of Establishment"
                hint="Enter the date the company was incorporated."
                error={errors.yearOfEstablishment}
                hasValue={Boolean(form.yearOfEstablishment)}
              >
                <div className="relative">
                  <input
                    id="yearOfEstablishment"
                    name="yearOfEstablishment"
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="\d{2}-\d{2}-\d{4}"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.yearOfEstablishment)}
                    aria-describedby={
                      errors.yearOfEstablishment
                        ? "yearOfEstablishment-error"
                        : "yearOfEstablishment-hint"
                    }
                    value={formatDateForDisplay(form.yearOfEstablishment)}
                    onChange={(e) =>
                      handleFieldChange(
                        "yearOfEstablishment",
                        formatDateInput(e.target.value)
                      )
                    }
                    placeholder="DD-MM-YYYY"
                    className={`${getInputClass(errors.yearOfEstablishment)} pr-10`}
                  />
                  <button
                    type="button"
                    aria-label="Open establishment date picker"
                    onClick={() => establishmentDatePickerRef.current?.showPicker()}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-slate-600 hover:text-[#124e66]"
                  >
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    ref={establishmentDatePickerRef}
                    type="date"
                    tabIndex={-1}
                    aria-hidden="true"
                    value={toIsoDate(form.yearOfEstablishment)}
                    onChange={(e) =>
                      handleFieldChange("yearOfEstablishment", e.target.value)
                    }
                    className="pointer-events-none absolute h-0 w-0 opacity-0"
                  />
                </div>
              </FieldWrapper>

              <FieldWrapper
                id="turnOver"
                label="Turn Over"
                hint="Specify annual turnover for the latest financial year (e.g., ₹ 12 Cr)."
                error={errors.turnOver}
              >
                <input
                  id="turnOver"
                  name="turnOver"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.turnOver)}
                  aria-describedby={
                    errors.turnOver ? "turnOver-error" : "turnOver-hint"
                  }
                  placeholder="e.g., ₹ 12.5 Crore (FY 2025-26)"
                  value={form.turnOver}
                  onChange={(e) => handleFieldChange("turnOver", e.target.value)}
                  className={getInputClass(errors.turnOver)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="salesTaxNoDate"
                label="Sales Tax No. & Date"
                hint="Enter legacy Sales Tax / TIN number and date (or N/A if not applicable)."
                error={errors.salesTaxNoDate}
              >
                <input
                  id="salesTaxNoDate"
                  name="salesTaxNoDate"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.salesTaxNoDate)}
                  aria-describedby={
                    errors.salesTaxNoDate
                      ? "salesTaxNoDate-error"
                      : "salesTaxNoDate-hint"
                  }
                  placeholder="e.g., TIN 27123456789V / 15-04-2015"
                  value={form.salesTaxNoDate}
                  onChange={(e) =>
                    handleFieldChange("salesTaxNoDate", e.target.value)
                  }
                  className={getInputClass(errors.salesTaxNoDate)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="gstNoDate"
                label="GST No. & Date"
                hint="15-digit GSTIN along with effective registration date."
                error={errors.gstNoDate}
              >
                <input
                  id="gstNoDate"
                  name="gstNoDate"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.gstNoDate)}
                  aria-describedby={
                    errors.gstNoDate ? "gstNoDate-error" : "gstNoDate-hint"
                  }
                  placeholder="e.g., 27AABCU9603R1ZM / 01-07-2017"
                  value={form.gstNoDate}
                  onChange={(e) => handleFieldChange("gstNoDate", e.target.value)}
                  className={getInputClass(errors.gstNoDate)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="eccNo"
                label="ECC No."
                hint="Excise Control Code (or enter N/A if not applicable)."
                error={errors.eccNo}
              >
                <input
                  id="eccNo"
                  name="eccNo"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.eccNo)}
                  aria-describedby={errors.eccNo ? "eccNo-error" : "eccNo-hint"}
                  placeholder="e.g., AABCU9603RXM001 or N/A"
                  value={form.eccNo}
                  onChange={(e) => handleFieldChange("eccNo", e.target.value)}
                  className={getInputClass(errors.eccNo)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="ssiRegnNoDate"
                label="SSI Regn. No. & Date"
                hint="SSI / Udyam MSME registration number and issue date."
                error={errors.ssiRegnNoDate}
              >
                <input
                  id="ssiRegnNoDate"
                  name="ssiRegnNoDate"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.ssiRegnNoDate)}
                  aria-describedby={
                    errors.ssiRegnNoDate
                      ? "ssiRegnNoDate-error"
                      : "ssiRegnNoDate-hint"
                  }
                  placeholder="e.g., UDYAM-MH-26-0012345 / 12-08-2021"
                  value={form.ssiRegnNoDate}
                  onChange={(e) =>
                    handleFieldChange("ssiRegnNoDate", e.target.value)
                  }
                  className={getInputClass(errors.ssiRegnNoDate)}
                />
              </FieldWrapper>
            </div>
          </SectionCard>

          {/* Section 4: Major Customers */}
          <SectionCard
            id="section-customers"
            stepLabel="Section 4 of 5"
            title="Major Customers"
            subtitle="List four key existing clients or OEM customers"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldWrapper
                id="majorCustomer1"
                label="Major Customer 1"
                hint="Primary key customer name and city."
                badge="Customer #1"
                error={errors.majorCustomer1}
              >
                <input
                  id="majorCustomer1"
                  name="majorCustomer1"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.majorCustomer1)}
                  aria-describedby={
                    errors.majorCustomer1
                      ? "majorCustomer1-error"
                      : "majorCustomer1-hint"
                  }
                  placeholder="e.g., Tata Motors Ltd., Pune"
                  value={form.majorCustomer1}
                  onChange={(e) =>
                    handleFieldChange("majorCustomer1", e.target.value)
                  }
                  className={getInputClass(errors.majorCustomer1)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="majorCustomer2"
                label="Major Customer 2"
                hint="Second key customer name and city."
                badge="Customer #2"
                error={errors.majorCustomer2}
              >
                <input
                  id="majorCustomer2"
                  name="majorCustomer2"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.majorCustomer2)}
                  aria-describedby={
                    errors.majorCustomer2
                      ? "majorCustomer2-error"
                      : "majorCustomer2-hint"
                  }
                  placeholder="e.g., Bharat Forge Ltd., Pune"
                  value={form.majorCustomer2}
                  onChange={(e) =>
                    handleFieldChange("majorCustomer2", e.target.value)
                  }
                  className={getInputClass(errors.majorCustomer2)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="majorCustomer3"
                label="Major Customer 3"
                hint="Third key customer name and city."
                badge="Customer #3"
                error={errors.majorCustomer3}
              >
                <input
                  id="majorCustomer3"
                  name="majorCustomer3"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.majorCustomer3)}
                  aria-describedby={
                    errors.majorCustomer3
                      ? "majorCustomer3-error"
                      : "majorCustomer3-hint"
                  }
                  placeholder="e.g., Mahindra & Mahindra Ltd."
                  value={form.majorCustomer3}
                  onChange={(e) =>
                    handleFieldChange("majorCustomer3", e.target.value)
                  }
                  className={getInputClass(errors.majorCustomer3)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="majorCustomer4"
                label="Major Customer 4"
                hint="Fourth key customer name and city."
                badge="Customer #4"
                error={errors.majorCustomer4}
              >
                <input
                  id="majorCustomer4"
                  name="majorCustomer4"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.majorCustomer4)}
                  aria-describedby={
                    errors.majorCustomer4
                      ? "majorCustomer4-error"
                      : "majorCustomer4-hint"
                  }
                  placeholder="e.g., Kirloskar Oil Engines Ltd."
                  value={form.majorCustomer4}
                  onChange={(e) =>
                    handleFieldChange("majorCustomer4", e.target.value)
                  }
                  className={getInputClass(errors.majorCustomer4)}
                />
              </FieldWrapper>
            </div>
          </SectionCard>

          {/* Section 5: Commercial & Technical Details */}
          <SectionCard
            id="section-commercial"
            stepLabel="Section 5 of 5"
            title="Commercial & Technical Details"
            subtitle="Payment terms, inspection & testing facilities, quality metrics, and attachments"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FieldWrapper
                id="paymentTerms"
                label="Payment Terms"
                hint="Mention standard credit period, advance requirements, or billing terms."
                error={errors.paymentTerms}
                fullWidth
              >
                <textarea
                  id="paymentTerms"
                  name="paymentTerms"
                  rows={3}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.paymentTerms)}
                  aria-describedby={
                    errors.paymentTerms ? "paymentTerms-error" : "paymentTerms-hint"
                  }
                  placeholder="e.g., 30 days credit from date of receipt & acceptance of material"
                  value={form.paymentTerms}
                  onChange={(e) => handleFieldChange("paymentTerms", e.target.value)}
                  className={getInputClass(errors.paymentTerms)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="inspectionFacilitiesDetails"
                label="Inspection Facilities (Details)"
                hint="List available instruments (CMM, vernier, micrometer, height gauge, etc.)."
                error={errors.inspectionFacilitiesDetails}
              >
                <textarea
                  id="inspectionFacilitiesDetails"
                  name="inspectionFacilitiesDetails"
                  rows={3}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.inspectionFacilitiesDetails)}
                  aria-describedby={
                    errors.inspectionFacilitiesDetails
                      ? "inspectionFacilitiesDetails-error"
                      : "inspectionFacilitiesDetails-hint"
                  }
                  placeholder="e.g., Mitutoyo CMM, Digital Vernier, Air Gauges, Surface Roughness Tester"
                  value={form.inspectionFacilitiesDetails}
                  onChange={(e) =>
                    handleFieldChange("inspectionFacilitiesDetails", e.target.value)
                  }
                  className={getInputClass(errors.inspectionFacilitiesDetails)}
                />
              </FieldWrapper>

              <FileAttachmentField
                id="inspectionFacilitiesAttachment"
                name="inspectionFacilitiesAttachment"
                label="Inspection Facilities (Attachment)"
                hint="Upload equipment list or calibration summary (PDF, DOC, JPG, PNG; Max 8 MB)."
                file={files.inspectionFacilitiesAttachment}
                error={errors.inspectionFacilitiesAttachment}
                inputRef={inspectionFileRef}
                onChange={handleFileChange}
              />

              <FieldWrapper
                id="materialTestingDetails"
                label="Material Testing Facilities (Details)"
                hint="Describe in-house or NABL-approved lab testing capabilities."
                error={errors.materialTestingDetails}
              >
                <textarea
                  id="materialTestingDetails"
                  name="materialTestingDetails"
                  rows={3}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.materialTestingDetails)}
                  aria-describedby={
                    errors.materialTestingDetails
                      ? "materialTestingDetails-error"
                      : "materialTestingDetails-hint"
                  }
                  placeholder="e.g., Hardness Tester (Rockwell/Brinell), Spectrometer, Tensile Testing"
                  value={form.materialTestingDetails}
                  onChange={(e) =>
                    handleFieldChange("materialTestingDetails", e.target.value)
                  }
                  className={getInputClass(errors.materialTestingDetails)}
                />
              </FieldWrapper>

              <FileAttachmentField
                id="materialTestingAttachment"
                name="materialTestingAttachment"
                label="Material Testing Facilities (Attachment)"
                hint="Upload lab scope or sample test report (PDF, DOC, JPG, PNG; Max 8 MB)."
                file={files.materialTestingAttachment}
                error={errors.materialTestingAttachment}
                inputRef={materialFileRef}
                onChange={handleFileChange}
              />

              <FieldWrapper
                id="capacity"
                label="Capacity"
                hint="Monthly or annual production capacity (units, tons, or machine hours)."
                error={errors.capacity}
              >
                <input
                  id="capacity"
                  name="capacity"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.capacity)}
                  aria-describedby={
                    errors.capacity ? "capacity-error" : "capacity-hint"
                  }
                  placeholder="e.g., 50,000 parts / month or 2,400 machine hrs"
                  value={form.capacity}
                  onChange={(e) => handleFieldChange("capacity", e.target.value)}
                  className={getInputClass(errors.capacity)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="processCapability"
                label="Process Capability"
                hint="Mention Cpk/Ppk levels or key manufacturing processes & tolerances."
                error={errors.processCapability}
              >
                <input
                  id="processCapability"
                  name="processCapability"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.processCapability)}
                  aria-describedby={
                    errors.processCapability
                      ? "processCapability-error"
                      : "processCapability-hint"
                  }
                  placeholder="e.g., Cpk >= 1.33, CNC Turning & VMC (±0.01 mm)"
                  value={form.processCapability}
                  onChange={(e) =>
                    handleFieldChange("processCapability", e.target.value)
                  }
                  className={getInputClass(errors.processCapability)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="minimumBatchSize"
                label="Minimum Batch Size"
                hint="Minimum order quantity (MOQ) per production run."
                error={errors.minimumBatchSize}
              >
                <input
                  id="minimumBatchSize"
                  name="minimumBatchSize"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.minimumBatchSize)}
                  aria-describedby={
                    errors.minimumBatchSize
                      ? "minimumBatchSize-error"
                      : "minimumBatchSize-hint"
                  }
                  placeholder="e.g., 100 Nos. or Trial batch negotiable"
                  value={form.minimumBatchSize}
                  onChange={(e) =>
                    handleFieldChange("minimumBatchSize", e.target.value)
                  }
                  className={getInputClass(errors.minimumBatchSize)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="customerComplaint"
                label="Customer Complaint"
                hint="Number of customer complaints in last 12 months or resolution SLA."
                error={errors.customerComplaint}
              >
                <input
                  id="customerComplaint"
                  name="customerComplaint"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.customerComplaint)}
                  aria-describedby={
                    errors.customerComplaint
                      ? "customerComplaint-error"
                      : "customerComplaint-hint"
                  }
                  placeholder="e.g., 0 complaints in FY 25-26 (8D within 48 hrs)"
                  value={form.customerComplaint}
                  onChange={(e) =>
                    handleFieldChange("customerComplaint", e.target.value)
                  }
                  className={getInputClass(errors.customerComplaint)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="internalRejectionPpm"
                label="Internal Rejection PPM"
                hint="Average internal rejection rate in Parts Per Million (PPM)."
                error={errors.internalRejectionPpm}
              >
                <input
                  id="internalRejectionPpm"
                  name="internalRejectionPpm"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.internalRejectionPpm)}
                  aria-describedby={
                    errors.internalRejectionPpm
                      ? "internalRejectionPpm-error"
                      : "internalRejectionPpm-hint"
                  }
                  placeholder="e.g., < 250 PPM"
                  value={form.internalRejectionPpm}
                  onChange={(e) =>
                    handleFieldChange("internalRejectionPpm", e.target.value)
                  }
                  className={getInputClass(errors.internalRejectionPpm)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="hazardousCertificate"
                label="Hazardous & Toxic Material Certificate"
                hint="Specify RoHS, REACH, MSDS compliance or N/A."
                error={errors.hazardousCertificate}
              >
                <input
                  id="hazardousCertificate"
                  name="hazardousCertificate"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.hazardousCertificate)}
                  aria-describedby={
                    errors.hazardousCertificate
                      ? "hazardousCertificate-error"
                      : "hazardousCertificate-hint"
                  }
                  placeholder="e.g., RoHS & REACH Compliant / MSDS Available"
                  value={form.hazardousCertificate}
                  onChange={(e) =>
                    handleFieldChange("hazardousCertificate", e.target.value)
                  }
                  className={getInputClass(errors.hazardousCertificate)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="objectionToVisit"
                label="Any Objection to Customer Visit?"
                hint="Confirm if Yathartha Yantra Udyog team may audit your facility."
                error={errors.objectionToVisit}
              >
                <select
                  id="objectionToVisit"
                  name="objectionToVisit"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.objectionToVisit)}
                  aria-describedby={
                    errors.objectionToVisit
                      ? "objectionToVisit-error"
                      : "objectionToVisit-hint"
                  }
                  value={form.objectionToVisit}
                  onChange={(e) =>
                    handleFieldChange("objectionToVisit", e.target.value)
                  }
                  className={getInputClass(errors.objectionToVisit)}
                >
                  <option value="">Select</option>
                  {YES_NO_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </FieldWrapper>

              <FieldWrapper
                id="otherInformation"
                label="Any Other Information?"
                hint="Select additional certifications or status relevant to supplier approval."
                error={errors.otherInformation}
              >
                <select
                  id="otherInformation"
                  name="otherInformation"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.otherInformation)}
                  aria-describedby={
                    errors.otherInformation
                      ? "otherInformation-error"
                      : "otherInformation-hint"
                  }
                  value={form.otherInformation}
                  onChange={(e) =>
                    handleFieldChange("otherInformation", e.target.value)
                  }
                  className={getInputClass(errors.otherInformation)}
                >
                  <option value="">Select</option>
                  {OTHER_INFO_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </FieldWrapper>

              <FileAttachmentField
                id="companyProfileAttachment"
                name="companyProfileAttachment"
                label="Company Profile Attachment"
                hint="Attach company brochure, ISO certificate, or profile PDF (Max 8 MB)."
                file={files.companyProfileAttachment}
                error={errors.companyProfileAttachment}
                inputRef={profileFileRef}
                onChange={handleFileChange}
              />

              <FieldWrapper
                id="customerEmail"
                label="Customer Email"
                hint="The completed PDF will be emailed here after saving."
                error={errors.customerEmail}
              >
                <input
                  id="customerEmail"
                  name="customerEmail"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.customerEmail)}
                  aria-describedby={
                    errors.customerEmail
                      ? "customerEmail-error"
                      : "customerEmail-hint"
                  }
                  placeholder="e.g., procurement@yatharthayantra.com"
                  value={form.customerEmail}
                  onChange={(e) =>
                    handleFieldChange("customerEmail", e.target.value)
                  }
                  className={getInputClass(errors.customerEmail)}
                />
              </FieldWrapper>
            </div>
          </SectionCard>

          {/* Bottom Action Bar */}
          <div className="no-print sticky bottom-4 z-30 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white/95 px-5 py-4 shadow-lg backdrop-blur-sm">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#124e66] px-5 py-2 text-xs font-bold tracking-wider text-white uppercase shadow-sm transition hover:bg-[#0d3b52] focus:outline-none focus:ring-2 focus:ring-[#124e66]/40"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              View
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-slate-500 px-5 py-2 text-xs font-bold tracking-wider text-white uppercase shadow-sm transition hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-400/40"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>

          </div>
        </form>
      </main>

      {/* Step 1 & 2: Preview / Review Pop-up Window */}
      {isPreviewOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
        >
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#0d3b52] px-6 py-4 text-white">
              <div>
                <h2 id="preview-modal-title" className="text-base font-bold">
                  {isCurrentSaved
                    ? "Registration Submitted Successfully"
                    : "Review Supplier Registration Details"}
                </h2>
                <p className="text-xs text-sky-100/90">
                  {isCurrentSaved
                    ? `Sr. No. ${form.srNo} is ready. Click Download PDF below.`
                    : `Please review all details for Sr. No. ${form.srNo} before final submission.`}
                </p>
              </div>
              <button
                type="button"
                onClick={isCurrentSaved ? handleClear : () => setIsPreviewOpen(false)}
                aria-label="Close preview window"
                className="cursor-pointer rounded-lg p-1.5 text-sky-100 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 space-y-5 overflow-y-auto p-6 text-sm">
              {isCurrentSaved && (
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Form submitted for <strong>{form.supplierName}</strong> (
                    {form.srNo}).
                  </span>
                </div>
              )}

              {[
                {
                  title: "1. Registration Details",
                  items: [
                    ["Sr. No.", form.srNo],
                    ["Supplier Name", form.supplierName],
                    ["Address", form.address],
                    ["City", form.addressCity],
                    ["State (Address)", form.addressState],
                    ["Pincode", form.addressPincode],
                    ["Phone No. (Works)", form.phoneWorks],
                    ["Phone No. (Head Office)", form.phoneHeadOffice],
                    ["Email - 1", form.email1],
                    ["Email - 2", form.email2],
                  ],
                },
                {
                  title: "2. Contact Person",
                  items: [
                    ["Contact Person", form.contactPerson],
                    ["Designation", form.designation],
                    ["Phone No.", form.contactPhone],
                    ["Working Hours", form.workingHours],
                  ],
                },
                {
                  title: "3. Company Details",
                  items: [
                    [
                      "Nature of Industry",
                      form.natureOfIndustry === "Other"
                        ? form.natureOfIndustryOther
                        : form.natureOfIndustry,
                    ],
                    ["Year of Establishment", form.yearOfEstablishment],
                    ["Turn Over", form.turnOver],
                    ["Sales Tax No. & Date", form.salesTaxNoDate],
                    ["GST No. & Date", form.gstNoDate],
                    ["ECC No.", form.eccNo],
                    ["SSI Regn. No. & Date", form.ssiRegnNoDate],
                  ],
                },
                {
                  title: "4. Major Customers",
                  items: [
                    ["Major Customer 1", form.majorCustomer1],
                    ["Major Customer 2", form.majorCustomer2],
                    ["Major Customer 3", form.majorCustomer3],
                    ["Major Customer 4", form.majorCustomer4],
                  ],
                },
                {
                  title: "5. Commercial & Technical Details",
                  items: [
                    ["Payment Terms", form.paymentTerms],
                    [
                      "Inspection Facilities (Details)",
                      form.inspectionFacilitiesDetails,
                    ],
                    [
                      "Inspection Facilities (Attachment)",
                      files.inspectionFacilitiesAttachment
                        ? `${files.inspectionFacilitiesAttachment.name} (${(
                            files.inspectionFacilitiesAttachment.size /
                            (1024 * 1024)
                          ).toFixed(2)} MB)`
                        : "—",
                    ],
                    [
                      "Material Testing Facilities (Details)",
                      form.materialTestingDetails,
                    ],
                    [
                      "Material Testing Facilities (Attachment)",
                      files.materialTestingAttachment
                        ? `${files.materialTestingAttachment.name} (${(
                            files.materialTestingAttachment.size /
                            (1024 * 1024)
                          ).toFixed(2)} MB)`
                        : "—",
                    ],
                    ["Capacity", form.capacity],
                    ["Process Capability", form.processCapability],
                    ["Minimum Batch Size", form.minimumBatchSize],
                    ["Customer Complaint", form.customerComplaint],
                    ["Internal Rejection PPM", form.internalRejectionPpm],
                    [
                      "Hazardous & Toxic Material Certificate",
                      form.hazardousCertificate,
                    ],
                    ["Any Objection to Customer Visit?", form.objectionToVisit],
                    ["Any Other Information?", form.otherInformation],
                    [
                      "Company Profile Attachment",
                      files.companyProfileAttachment
                        ? `${files.companyProfileAttachment.name} (${(
                            files.companyProfileAttachment.size /
                            (1024 * 1024)
                          ).toFixed(2)} MB)`
                        : "—",
                    ],
                    ["Customer Email", form.customerEmail],
                  ],
                },
              ].map((section) => (
                <div
                  key={section.title}
                  className="overflow-hidden rounded-lg border border-slate-200"
                >
                  <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-[#0d3b52] uppercase">
                    {section.title}
                  </div>
                  <dl className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                    {section.items.map(([label, value]) => (
                      <div
                        key={label}
                        className="border-b border-slate-100 px-4 py-2.5"
                      >
                        <dt className="text-[11px] font-semibold text-slate-500">
                          {label}
                        </dt>
                        <dd className="mt-0.5 break-words text-xs font-medium text-slate-900">
                          {value || "—"}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
              {!isCurrentSaved ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsPreviewOpen(false)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-bold tracking-wider text-slate-700 uppercase shadow-xs transition hover:bg-slate-100"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit / Update
                  </button>
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={isSubmitting}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#16803c] px-5 py-2 text-xs font-bold tracking-wider text-white uppercase shadow-sm transition hover:bg-[#136931] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#c25900] px-5 py-2 text-xs font-bold tracking-wider text-white uppercase shadow-sm transition hover:bg-[#a64b00]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download PDF
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-slate-500 px-5 py-2 text-xs font-bold tracking-wider text-white uppercase shadow-sm transition hover:bg-slate-600"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Close
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
      </div>

      {/* Stage 2: Dedicated 2-Page A4 Printable PDF Layout */}
      <PrintableSupplierPdf
        form={{
          ...form,
          natureOfIndustry:
            form.natureOfIndustry === "Other"
              ? form.natureOfIndustryOther
              : form.natureOfIndustry,
        }}
      />
    </>
  );
}
