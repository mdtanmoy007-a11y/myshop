# Firebase Product Store (Static site + Admin Panel)

**What this is:**  
A complete static website + admin panel for showcasing and selling products, built for Firebase (Auth, Firestore, Storage) and deployable to GitHub Pages or Firebase Hosting. Designed to use only free tiers.

**Included files:**
- index.html — Public storefront (view products, add to cart, checkout via order form)
- admin.html — Admin panel (login, add/edit/delete products, view orders)
- firebase-config.js — Placeholder for your Firebase config (fill with your project's keys)
- app.js — Frontend JS for storefront
- admin.js — Admin JS for product & order management
- styles.css — Minimal styling (uses Tailwind CDN in HTML)
- utils.js — Shared helper functions (cart, formatting)
- rules-firestore.txt — Recommended Firestore rules
- rules-storage.txt — Recommended Storage rules
- deploy-instructions.md — Step-by-step deploy guide (Firebase + GitHub Pages)

**Quick start (summary):**
1. Create a Firebase project at https://console.firebase.google.com/.
2. Enable Authentication (Email/Password).
3. Create Firestore in **production mode**.
4. Enable Firebase Storage.
5. Copy your Firebase config into `firebase-config.js`.
6. (Optional) Create an admin user (use the UI to sign up then set a custom claim using Firebase CLI or use a `admins` collection — admin.html uses an `admins` collection approach).
7. Deploy: Use GitHub Pages (push repository) or `firebase deploy` (recommended for custom domain).

See `deploy-instructions.md` for detailed steps and security rules.

**Notes on security & lifetime:**
- The app is designed to work on Firebase's free tier. For low-to-moderate traffic this will remain free for a long time.
- Firestore + Storage rules included to restrict who can write products and read/write orders. Follow the instructions to create an `admins` collection with admin UIDs or use custom claims.
- Backups: periodically export Firestore data via Firebase Console.

