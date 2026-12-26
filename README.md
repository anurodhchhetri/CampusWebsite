# Pulchowk Connect (Node.js + React)

A mobile-friendly and laptop-friendly interest network built for **Pulchowk Campus** students.

## Run Locally or Host

Requires **Node.js 18+** (zero `npm install` needed — uses built-in Node.js modules).

```bash
npm start
# or
node server.js
```

On Windows, you can also double-click `start.bat`.
The server runs on `http://localhost:3000` (or `process.env.PORT` when hosted on Render, Railway, Fly.io, etc.).

## Features

- **Onboarding**: Pulchowk Campus notice, Name (optional), Gmail (compulsory), Instagram username (optional), and an immediate option after proceeding to **share Instagram (IG) or keep it private**.
- **8 Interactive Interest Sections**: Music (Nepali, Hindi, English + MusicBrainz online search), Books & Literature, Research & Academics (Learn / Teach subjects), Philosophy & Ideas, Drawing & Painting, TV & Films, Sports & Games, and Fitness (Gym Mate & training times).
- **Search Profiles**: Search any student by **Name**, **Gmail**, or **Instagram username**.
- **My Profile & Photo Upload**: Upload a profile picture (stored in `uploads/`), edit bio/department, and toggle Name / Instagram / Gmail visibility.
- **Inspect Profiles**: Click **Inspect Profile** on any student card to view their avatar, bio, contact links, and all selected interests.
- **Dark Mode**: Automatic or manual toggle in the sticky header.
