# Rofiqul Islam Rimon — Personal Portfolio

A statically exported Next.js portfolio hosted on Firebase Hosting. Firebase Authentication protects the administrator sign-in, and Cloud Firestore stores contact messages and powers the private admin inbox.

## Stack

- Next.js 15 / React 18 — static frontend (out/)
- Firebase Hosting — public website
- Firebase Authentication — administrator email/password sign-in
- Cloud Firestore — contact-message storage and admin inbox
- Firestore Security Rules — public create-only access and administrator-only inbox access

This project is designed to run on the Firebase Spark (no-cost) plan. It does not require a PHP backend, InfinityFree, Cloud Functions, or a separate PHP hosting account.

## Free-plan architecture and limitations

- The contact form writes directly to Cloud Firestore.
- The administrator signs in with Firebase Authentication and reads messages from Firestore.
- Firestore Security Rules validate public submissions and restrict reading, updating, and deleting messages to the configured administrator UID.
- No server-side email notification is sent when a message arrives. Cloud Functions require the Blaze billing plan. Do not add a service-account key or SMTP password to frontend environment variables.
- Messages can be reviewed from /admin/. The public contact section also displays a direct email link.

Firebase Spark has usage quotas and service limits. Check the Firebase console's usage page periodically. Do not upgrade to Blaze unless you explicitly choose to enable paid services.

## Local development

1. Install Node.js 20+.
2. Install dependencies:

       npm ci

3. Copy .env.example to .env.local and fill in the Firebase web app configuration.
4. Start the development server:

       npm run dev

## Firebase project setup

1. Open Firebase Console and select project mdrofiqulislam01516-eb7ea.
2. Confirm the registered Firebase Web App configuration in .env.local.
3. Enable Authentication > Sign-in method > Email/Password.
4. Create the administrator account in Firebase Authentication. Set its exact UID in NEXT_PUBLIC_FIREBASE_ADMIN_UID.
5. Create the Cloud Firestore database.
6. Confirm firestore.rules contains the exact administrator UID before deploying rules.
7. Confirm the Hosting site ID in firebase.json.

Firebase web configuration values are public client identifiers. Firestore Security Rules provide the access control. Never put SMTP passwords, service-account JSON, or private credentials in any NEXT_PUBLIC_* variable.

## Build and deploy to Firebase Hosting

Install the Firebase CLI once:

    npm install --global firebase-tools

Run these commands from the project root:

    npm ci
    npm run build
    firebase login
    firebase deploy --only hosting,firestore:rules --project mdrofiqulislam01516-eb7ea

The static website is generated in out/. The admin route is /admin/; its data access is protected by Firestore Security Rules, not just by hiding the page in the browser.

Do not deploy rules until the real administrator UID has replaced any placeholder. Deploy only when you explicitly intend to publish the current local branch.

## Contact form and admin inbox

- The public form writes name, email, message, and a server timestamp to the contactMessages Firestore collection.
- The public form cannot read existing messages.
- Only the configured administrator UID can read, update, or delete contact-message documents.
- Visit /admin/ and sign in with the Firebase Authentication administrator account.
- There is no automatic email notification on the Spark-only setup. Review new submissions in the admin inbox or use the direct email address shown on the contact page.

## Environment variables

See .env.example. Create a local .env.local; never commit it.

## SEO / domain

The current primary canonical and sitemap URL is https://mdrofiqulislam01516-eb7ea.web.app. If a custom domain is connected and verified later, update the canonical URL, Open Graph URL, robots sitemap URL, and sitemap entries together.

## Project structure

- app/ — static Next.js routes, including /admin
- components/ — portfolio UI and Firebase admin dashboard
- lib/firebase.js — Firebase client initialization
- firestore.rules — Firestore access policy
- firebase.json — Firebase Hosting and Firestore deployment config
- public/ — static assets
