# Deploy instructions (Firebase + GitHub Pages)

## 1) Create Firebase project
1. Go to https://console.firebase.google.com/ and create a new project.
2. In Project settings -> General -> Add a web app. Copy the config and paste into `firebase-config.js`.

## 2) Enable services
- Authentication -> Sign-in method -> Email/Password (enable)
- Firestore -> Create database (in production mode; region near you)
- Storage -> create default bucket

## 3) Setup admin user
1. Sign up from `admin.html` (Signup button).
2. In Firestore console, create collection `admins` and add a document with **ID = user UID** and content: `{ "role": "admin" }`.
   - You can find the UID in Authentication -> Users after signup.

## 4) Run locally (optional)
- You can open `index.html` and `admin.html` in browser locally. Some browsers block CORS for `file://`, so use a simple static server:
  - Python 3: `python -m http.server 8000` in project directory.

## 5) Deploy to GitHub Pages
1. Create a new GitHub repo and push these files.
2. In repo Settings -> Pages -> Source -> main branch / root -> Save.
3. After a minute, your site will be available at `https://<your-username>.github.io/<repo>/index.html`.

## 6) (Optional) Deploy to Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. `firebase login`
3. `firebase init hosting` -> choose project, choose `public` directory (set to current), single-page app? no.
4. `firebase deploy --only hosting`

## 7) Secure rules & scaling
- Use the provided Firestore and Storage rules.
- Monitor usage in Firebase console; upgrade when necessary.

