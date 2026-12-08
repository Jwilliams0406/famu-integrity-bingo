FAMU INTEGRITY BINGO — SELF-PACED EDITION

WHAT THIS VERSION DOES
- No host, room, or room code. Each student starts independently.
- Email/password registration with Firebase email verification. Only verified @famu.edu accounts can use the game/backend.
- Random 5x5 card (24 topics plus FREE center).
- Answers are checked by Firebase Cloud Functions, not by the browser.
- Completion time is measured by the server. The global leaderboard keeps each student's best time.
- Leaderboard displays display names and times, never email addresses.

FILES
- index.html: replace the current GitHub repository index.html with this file.
- functions/index.js: trusted server-side answer validation and scoring.
- functions/package.json: Cloud Functions dependencies.
- database.rules.json and firebase.json: Firebase configuration and database security rules.
- .firebaserc: points Firebase CLI to project erm-bingo.

ONE-TIME FIREBASE CONSOLE CHECKS
1. Authentication > Sign-in method: enable Email/Password.
2. Authentication > Settings > Authorized domains: add jwilliams0406.github.io (if that is the exact GitHub Pages hostname shown in your browser).
3. Authentication > Templates: customize the email verification message if desired.
4. Realtime Database must already exist at the databaseURL in index.html.
5. Cloud Functions deployment requires the Firebase project to use the Blaze (pay-as-you-go) plan. Review current Firebase pricing and set a budget alert before deploying.

DEPLOY THE BACKEND (from the project folder in a terminal)
1. Install Node.js 20 or later and Firebase CLI: npm install -g firebase-tools
2. Sign in: firebase login
3. Select project: firebase use erm-bingo
4. Install function packages: cd functions && npm install && cd ..
5. Deploy rules and functions: firebase deploy --only database,functions

FRONT END / GITHUB PAGES
1. Replace the repository's existing index.html with this package's index.html.
2. Add the functions folder, firebase.json, database.rules.json, and .firebaserc to the repository.
3. Commit to main. GitHub Pages should rebuild automatically.
4. Open the GitHub Pages URL and register using a real @famu.edu email. Open the verification email and click its link. Return to the site and sign in.

IMPORTANT
- Firebase API configuration in index.html identifies the web project; it is not a password. Do not add service-account keys or private credentials to GitHub.
- The answer key is only in functions/index.js. Do not deploy a copy of the answer key to the public website.
- The leaderboard records the fastest successful completion per Firebase account. The public board shows display names and elapsed times only.
- If this is used for prizes, announce rules for duplicate accounts, ties, eligibility, and disqualification. Email verification confirms control of an address, not a student's enrollment status. For stricter FAMU identity checks, use an institution-approved identity provider or manual eligibility review.
