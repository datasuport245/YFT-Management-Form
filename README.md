# YFT Management Form

Supplier Registration Form for Yatharth Yantra Udyog. The application collects supplier details, uploads attachments to Google Drive, and stores submissions in Google Sheets through Google Apps Script.

## Features

- Supplier registration form with validation and preview
- Persistent serial numbers that do not get reused after individual deletions
- Automatic city/state lookup from a 6-digit Indian pincode
- City/village selection for pincodes with multiple locations
- File uploads to Google Drive
- Automatic submission date and time
- Google Sheet archive/delete action with deletion timestamp
- Printable supplier PDF

## Requirements

- Node.js 20 or newer
- Google Spreadsheet and Drive folder
- Google Apps Script web-app deployment
- data.gov.in API key for pincode lookup

## Local setup

```bash
npm install
```

Create or update `.env` in the project root:

```env
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/your-deployment-id/exec
DATA_GOV_API_KEY=your-data-gov-api-key
```

Run locally:

```bash
npm run dev
```

Open `http://localhost:3000`.

Production build:

```bash
npm run build
npm start
```

Never commit `.env` or API keys. The `google-apps-script/` folder is intentionally ignored by Git because it contains Google Sheet and Drive configuration.

## Google Sheet setup

Create these sheets with the exact names:

1. `Supplier Registration Form`
2. `Deleted Supplier Registration Form`

The main sheet must contain the form headers, including `Date and Time` and `Sr. No.`. The archive sheet should contain `Deleted At` followed by the supplier-data headers.

## Google Apps Script setup

The Apps Script source is in `google-apps-script/Code.gs`.

1. Open the spreadsheet and go to `Extensions > Apps Script`.
2. Paste the complete `Code.gs` contents.
3. Set the Spreadsheet ID, sheet names, and Drive folder ID at the top.
4. Save and deploy as a Web app:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the deployment URL into `GOOGLE_APPS_SCRIPT_URL`.
6. After changing `Code.gs`, deploy a new web-app version.

After reloading the spreadsheet, use `Supplier Actions > Archive/Delete Selected Row` to archive a selected supplier row. The row is copied to the deleted-records sheet with a `Deleted At` timestamp before being removed from the main sheet.

## Serial number behavior

- An empty supplier sheet starts at `YY/26-1`.
- Existing records initialize the counter.
- The counter is stored in Apps Script Properties, so deleting one record does not reuse its serial number.
- The counter resets only when no supplier serial records remain in the main sheet.

## Pincode lookup

The `/api/pincode` route calls the data.gov.in All India Pincode Directory API using `DATA_GOV_API_KEY`. The key remains server-side. A six-digit pincode fills the state and city automatically; multiple location results are shown in a city/village dropdown.

## Project structure

```text
src/app/api/pincode/route.ts                  Pincode lookup proxy
src/app/api/supplier-submissions/route.ts     Submission proxy
src/components/SupplierRegistrationForm.tsx   Main form
src/components/PrintableSupplierPdf.tsx       Printable PDF view
public/logo.jpg                               Company logo
google-apps-script/Code.gs                    Google Sheet/Drive integration
```
