# MAA GOURI FOUNDATION (মা গৌরী ফাউন্ডেশন)

Tagline: **“Choto Sahayya, Swabalambi Jibon”** | **“ছোট সাহায্য, স্বাবলম্বী জীবন”**  
Location: Uttar Harishchandrapur, Malda, West Bengal  
Official Contact / WhatsApp: 9733322375

## Package Structure
- **Root (`/`)**: All 35 static frontend files (`index.html`, `about.html`, `services.html`, `membership.html`, `loan.html`, `notices.html`, `contact.html`, `login.html`, `register.html`, `dashboard.html`, `profile.html`, `kyc.html`, `member-card.html`, `loan-application.html`, `loan-details.html`, `payment.html`, `passbook.html`, `statement.html`, `receipt.html`, `support.html`, `admin.html`, `members.html`, `applications.html`, `collections.html`, `reports.html`, `settings.html`, `style.css`, `app.js`, `auth.js`, `api.js`, `member.js`, `loan.js`, `admin.js`, `manifest.json`, `service-worker.js`). Safe to push directly to a public GitHub Pages repository—zero secrets are stored in frontend code.
- **`apps-script-backend/`**: All 15 Google Apps Script server modules (`Config.gs`, `Security.gs`, `Utils.gs`, `Code.gs`, `Auth.gs`, `Members.gs`, `KYC.gs`, `Applications.gs`, `Accounts.gs`, `Payments.gs`, `Receipts.gs`, `Passbook.gs`, `Notices.gs`, `Support.gs`, `Admin.gs`).

## Quick Deployment Steps
1. Create a Google Sheet named `Maa_Gouri_Foundation_DB` and open **Extensions -> Apps Script**.
2. Copy all `.gs` files from `apps-script-backend/` into the Apps Script project.
3. In **Project Settings -> Script Properties**, add `ENCRYPTION_SECRET` (a strong 32+ character secret) and any payment provider secrets (`PAYMENT_API_KEY`, `PAYMENT_SECRET`, `WEBHOOK_SECRET`, `ADMIN_SECRET`).
4. Run `setupDatabaseAndDrive()` once inside `Utils.gs` to auto-create all 16 database tabs and private Google Drive storage folders.
5. Deploy as a **Web App** (Execute as: *Me*, Who has access: *Anyone*), copy the public Web App URL, and paste it into `API_URL` inside `api.js`.
6. Upload all root frontend files to your GitHub repository and enable **GitHub Pages** from the `main` branch root (`/`).
