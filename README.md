# TELECTRO Membership

Responsive Telectro membership website with Supabase-backed account authentication, private membership applications, admin status review, and server-side email notifications.

## Included membership flow

- Account signup/login and email confirmation through Supabase Auth
- Member application with contact and delivery details
- Manual payment confirmation and admin-only application review
- Private member view protected by PostgreSQL row-level security
- Server-side new-application email notification through Resend
- Responsive light landing page and member/admin dashboards with reduced-motion support

Members see the admin's bank-transfer details after signup and submit an application when they say they have paid. Submissions remain pending and the member dashboard stays locked until an admin independently verifies the payment and reviews the application. The member's click is only a request for review; it does not mark a payment as paid.

The listed offer is ₦75,000 for a five-month membership, with one mobile phone and three power banks stated as benefits. Confirm final eligibility, terms, availability, delivery coverage, refunds, and consumer disclosures before accepting applications or payment.

## Configure backend services

The browser is configured to use the current Supabase project in `supabase-config.js`. A publishable key is intended for browser use; **never** place a secret key, database password, or email-provider secret in that file.

To initialize a new Supabase project, run these SQL files in the SQL Editor in order:

1. `supabase/schema.sql`
2. `supabase/member-payouts-migration.sql`
3. `supabase/admin-payment-date-migration.sql`
4. `supabase/referral-rewards-migration.sql`

Then configure Supabase Auth:

1. Enable the Email provider and email/password sign-in. The website uses email/password authentication; phone/SMS auth is not required.
2. Set the Site URL to `https://tele-club-ysap.vercel.app` and add it to the allowed redirect URLs. Also add `http://localhost:4173` when testing locally.
3. Keep email confirmation enabled for production and configure custom SMTP before inviting members; Supabase's default email service is rate-limited.
4. Create an administrator account through signup, confirm its email, then run the role-promotion SQL at the bottom of `supabase/schema.sql` with that administrator's email. Keep admin access limited to trusted staff.

To enable application-notification emails, deploy `supabase/functions/application-notification` and set its server-side secrets:

   ```sh
   supabase secrets set ADMIN_EMAIL=admin@example.com
   supabase secrets set EMAIL_FROM="Telectro <notifications@your-verified-domain.com>"
   supabase secrets set RESEND_API_KEY=re_...
   ```

   Supabase supplies `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions. Do not copy the service-role key into the browser.
Verify the sender domain with Resend and test verification and notification emails before launch.

If signup or login reports that the authentication service cannot be reached, verify that the Supabase project is active and that `supabase-config.js` contains that project's URL and publishable key. Also check the browser's network access to the Supabase Auth endpoint.

## Manual payment review

The website displays the configured admin bank-transfer details; it does not process payments through an online provider. Members submit their application after making payment, and the application remains pending until an admin independently checks the payment records and updates the application. No withdrawal feature is included. Never trust a browser-side payment claim as proof of payment, and never ask members for bank PINs, passwords, or OTPs.

Admins enter the verified calendar date when confirming a member's package payment and when recording a paid monthly payout. Members can see these admin-entered dates in their package details and payment history; the site does not infer a payment date.

## Local preview

Serve the repository root with any static web server, for example:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`. Configure the Supabase project first to exercise authentication and application submission.

## Data and security notes

- Application addresses and contact details are personal data. Publish an appropriate privacy notice, retention period, and support contact before collecting them.
- RLS policies restrict member access to their own application. Admin role assignment is a trusted, manual database operation.
- Admin email notifications include application contact and delivery information. Protect the admin mailbox and restrict who can access it.
- Review `supabase/schema.sql` and test RLS with separate member and admin accounts before production.
