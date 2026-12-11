import React from "react";

export interface PrintableSupplierData {
  srNo: string;
  supplierName: string;
  addressLine1: string;
  addressLine2: string;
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
  yearOfEstablishment: string;
  turnOver: string;
  state: string;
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

function PdfHeader({
  srNo,
  continued,
}: {
  srNo: string;
  continued?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-[#0b2f44] via-[#124e66] to-[#1a6882] px-4 py-3 text-white">
      <div className="flex items-center gap-3">
        <div className="shrink-0 overflow-hidden rounded-lg bg-white p-1">
          <img
            src="/logo.jpg"
            alt="YYU Logo"
            className="h-11 w-11 object-contain"
          />
        </div>
        <div>
          <p className="text-[14px] font-bold tracking-wider text-white uppercase">
            Yathartha Yantra Udyog
          </p>
          <p className="mt-0.5 text-[9.5px] leading-snug text-sky-100/90">
            Plot No-2, IDC Industrial Area, Hisar Road, Rohtak - 124001,
            Haryana, INDIA
          </p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-[12.5px] font-bold tracking-wide text-white uppercase">
          Supplier Registration Form{continued ? " (Contd.)" : ""}
        </p>
        <span className="mt-1 inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#0d3b52]">
          Sr. No.: {srNo}
        </span>
      </div>
    </div>
  );
}

function PdfFooter({ page }: { page: 1 | 2 }) {
  return (
    <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-[9px] font-medium text-slate-500">
      <span>Fmt No : F-PUR-01 / 26.08.13 / 00</span>
      <span>Yathartha Yantra Udyog • Supplier Assessment Record</span>
      <span className="font-bold text-[#0d3b52]">
        {page === 1 ? "CONTD. PAGE 2  •  Page 1 of 2" : "Page 2 of 2"}
      </span>
    </div>
  );
}

function ModernSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-2 flex items-center gap-2 border-b border-slate-200 pb-1">
        <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded bg-[#0d3b52] text-[9px] font-bold text-white">
          {number}
        </span>
        <h3 className="text-[10.5px] font-bold tracking-wider text-[#0d3b52] uppercase">
          {title}
        </h3>
      </div>
      <div className="px-1">{children}</div>
    </section>
  );
}

function InfoField({
  tag,
  label,
  value,
  fullWidth,
  highlight,
}: {
  tag: string;
  label: string;
  value: React.ReactNode;
  fullWidth?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={`${fullWidth ? "col-span-2" : ""} ${
        highlight
          ? "rounded-r-md border-l-2 border-[#124e66] bg-[#f4f8fa] px-2.5 py-1.5"
          : "border-b border-slate-100 pb-1.5"
      }`}
    >
      <p className="text-[8.5px] font-semibold tracking-wider text-slate-500 uppercase">
        <span className="mr-1 text-[#124e66]">{tag}</span>
        {label}
      </p>
      <div className="mt-0.5 break-words text-[10.5px] font-semibold text-slate-900">
        {value || "—"}
      </div>
    </div>
  );
}

export default function PrintableSupplierPdf({
  form,
}: {
  form: PrintableSupplierData;
}) {
  return (
    <div className="hidden print:block text-slate-900">
      {/* PAGE 1 */}
      <div className="print-page flex flex-col justify-between bg-white">
        <div className="space-y-3.5">
          <PdfHeader srNo={form.srNo} />

          {/* 01 Registration Details */}
          <ModernSection number="01" title="Registration Details">
            <div className="grid grid-cols-2 gap-x-5 gap-y-2">
              <InfoField
                tag="1.1"
                label="Supplier Name"
                value={form.supplierName}
                fullWidth
                highlight
              />

              <div className="col-span-2 border-b border-slate-100 pb-2">
                <p className="text-[8.5px] font-semibold tracking-wider text-slate-500 uppercase">
                  <span className="mr-1 text-[#124e66]">1.2</span>
                  Supplier Address
                </p>
                <div className="mt-1 grid grid-cols-2 gap-x-5 gap-y-1 text-[10px]">
                  <div>
                    <span className="text-slate-500">Address Line 1: </span>
                    <span className="font-semibold text-slate-900">
                      {form.addressLine1 || "—"}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Address Line 2: </span>
                    <span className="font-semibold text-slate-900">
                      {form.addressLine2 || "—"}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">City: </span>
                    <span className="font-semibold text-slate-900">
                      {form.addressCity || "—"}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">State / Pincode: </span>
                    <span className="font-semibold text-slate-900">
                      {form.addressState || "—"} — {form.addressPincode || "—"}
                    </span>
                  </div>
                </div>
              </div>

              <InfoField
                tag="1.3"
                label="Phone No. (Works)"
                value={form.phoneWorks}
              />
              <InfoField
                tag="1.4"
                label="Phone No. (Head Office)"
                value={form.phoneHeadOffice}
              />
              <InfoField tag="1.5" label="Email - 1" value={form.email1} />
              <InfoField tag="1.6" label="Email - 2" value={form.email2} />
            </div>
          </ModernSection>

          {/* 02 Contact Person */}
          <ModernSection number="02" title="Contact Person">
            <div className="grid grid-cols-2 gap-x-5 gap-y-2">
              <InfoField
                tag="2.1"
                label="Contact Person"
                value={form.contactPerson}
              />
              <InfoField
                tag="2.2"
                label="Designation"
                value={form.designation}
              />
              <InfoField
                tag="2.3"
                label="Phone No."
                value={form.contactPhone}
              />
              <InfoField
                tag="2.4"
                label="During Working Hrs."
                value={form.workingHours}
              />
            </div>
          </ModernSection>

          {/* 03 Company Details */}
          <ModernSection number="03" title="Company Details">
            <div className="grid grid-cols-2 gap-x-5 gap-y-2">
              <InfoField
                tag="3.1"
                label="Nature of Industry"
                value={form.natureOfIndustry}
              />
              <InfoField
                tag="3.2"
                label="Year of Establishment"
                value={form.yearOfEstablishment}
              />
              <InfoField tag="3.3" label="Turn Over" value={form.turnOver} />
              <InfoField tag="3.4" label="State" value={form.state} />
              <InfoField
                tag="3.5"
                label="Sales Tax No. & Date"
                value={form.salesTaxNoDate}
              />
              <InfoField
                tag="3.6"
                label="GST No. & Date"
                value={form.gstNoDate}
              />
              <InfoField tag="3.7" label="ECC No." value={form.eccNo} />
              <InfoField
                tag="3.8"
                label="SSI Regn. No. & Date"
                value={form.ssiRegnNoDate}
              />
            </div>
          </ModernSection>

          {/* 04 Major Customers */}
          <ModernSection number="04" title="Major Customers">
            <div className="grid grid-cols-2 gap-x-5 gap-y-2">
              <InfoField
                tag="4.1"
                label="Major Customer 1"
                value={form.majorCustomer1}
              />
              <InfoField
                tag="4.2"
                label="Major Customer 2"
                value={form.majorCustomer2}
              />
              <InfoField
                tag="4.3"
                label="Major Customer 3"
                value={form.majorCustomer3}
              />
              <InfoField
                tag="4.4"
                label="Major Customer 4"
                value={form.majorCustomer4}
              />
            </div>
          </ModernSection>
        </div>

        <PdfFooter page={1} />
      </div>

      {/* PAGE 2 */}
      <div className="print-page-last flex flex-col justify-between bg-white">
        <div className="space-y-4">
          <PdfHeader srNo={form.srNo} continued />

          {/* 05 Commercial & Technical Details */}
          <ModernSection number="05" title="Commercial & Technical Details">
            <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
              <InfoField
                tag="5.1"
                label="Payment Terms"
                value={
                  <span className="whitespace-pre-wrap">
                    {form.paymentTerms}
                  </span>
                }
                fullWidth
                highlight
              />
              <InfoField
                tag="5.2"
                label="Inspection Facilities (Details)"
                value={
                  <span className="whitespace-pre-wrap">
                    {form.inspectionFacilitiesDetails}
                  </span>
                }
              />
              <InfoField
                tag="5.3"
                label="Material Testing Facilities (Details)"
                value={
                  <span className="whitespace-pre-wrap">
                    {form.materialTestingDetails}
                  </span>
                }
              />
              <InfoField tag="5.4" label="Capacity" value={form.capacity} />
              <InfoField
                tag="5.5"
                label="Process Capability"
                value={form.processCapability}
              />
              <InfoField
                tag="5.6"
                label="Minimum Batch Size"
                value={form.minimumBatchSize}
              />
              <InfoField
                tag="5.7"
                label="Customer Complaint"
                value={form.customerComplaint}
              />
              <InfoField
                tag="5.8"
                label="Internal Rejection PPM"
                value={form.internalRejectionPpm}
              />
              <InfoField
                tag="5.9"
                label="Hazardous & Toxic Material Certificate"
                value={form.hazardousCertificate}
              />
              <InfoField
                tag="5.10"
                label="Any Objection to Customer Visit?"
                value={form.objectionToVisit}
              />
              <InfoField
                tag="5.11"
                label="Any Other Information?"
                value={form.otherInformation}
              />
              <InfoField
                tag="5.12"
                label="Customer Email"
                value={form.customerEmail}
                fullWidth
                highlight
              />
            </div>
          </ModernSection>

          {/* Note & Declaration */}
          <div className="rounded-r-md border-l-2 border-[#0d3b52] bg-[#f4f8fa] px-3.5 py-2.5">
            <p className="text-[9.5px] font-bold tracking-wider text-[#0d3b52] uppercase">
              Note &amp; Supplier Declaration
            </p>
            <p className="mt-0.5 text-[9.5px] leading-relaxed text-slate-700">
              PLEASE ATTACH SHEET WHEREVER YOU WANT TO GIVE MORE INFORMATION. We
              hereby certify that all particulars furnished in this supplier
              registration form are true and accurate to the best of our
              knowledge.
            </p>
          </div>

          {/* Official Use / Approval Signatures */}
          <div className="pt-2">
            <p className="mb-10 text-[9px] font-bold tracking-wider text-slate-500 uppercase">
              For Office Use Only — Verification &amp; Approval
            </p>
            <div className="grid grid-cols-3 gap-8 text-center text-[10px] font-semibold text-slate-700">
              <div className="border-t border-slate-400 pt-1.5">
                QA Department
              </div>
              <div className="border-t border-slate-400 pt-1.5">Date</div>
              <div className="border-t border-slate-400 pt-1.5">
                Purchase Department
              </div>
            </div>
          </div>
        </div>

        <PdfFooter page={2} />
      </div>
    </div>
  );
}
