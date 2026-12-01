# GoalTracker ✨

A team goal-tracking web app built with React, Vite, Tailwind CSS and Firebase. Create personal goals, earn points and badges for finishing them, and compete with friends in group leaderboards.

**🔗 Live demo:** [goaltracker-web.vercel.app](https://goaltracker-web.vercel.app)

Click **Try the demo** on the login page to look around without creating an account.

## 👩‍💻 My role

GoalTracker was a three-person team project with [@EdissonGP11](https://github.com/EdissonGP11) and [@DrewCal675](https://github.com/DrewCal675). I ([@Mcgumoon](https://github.com/Mcgumoon)) wrote most of the app (32 of 36 commits), merged the team's branches, and deployed it on Vercel.

**What I built**
- **Authentication:** register, login, logout, forgot password, change password and email verification with Firebase Auth
- **Goals:** create, edit and delete goals, points and badges, categories and due-date sorting
- **Goal history:** recent-goal filtering, a completed-goals history page, and auto-hiding completed goals after 48 hours
- **Groups:** creating and joining groups and the group page logic
- **Account settings:** the Delete Account feature, plus the demo login
- **Project setup and deployment:** initial React + Vite setup, merging branches, Vercel config

**What my teammates built**
- **@EdissonGP11:** Tailwind styling, the UI overhaul (current/completed sections, empty states) and the styled group dashboard with inline leaderboard
- **@DrewCal675:** the Delete Account button in Settings

## ✨ Features

- ➕ Create, ✏️ edit and 🗑️ delete goals
- ✅ Mark goals as completed (each one earns 1 point)
- 🗂️ Categories for grouping and filtering
- 🏅 Badges for reaching point milestones
- 👥 Groups with a shared leaderboard
- 🔐 Email/password and Google sign-in, with email verification
- 🎨 Responsive Tailwind UI

## 🧰 Tech stack

React · Vite · Tailwind CSS · Firebase Authentication · Cloud Firestore · Vercel

## 🚀 Quick start

```bash
npm install      # install dependencies
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the build
```

## 🔐 Environment variables

Create a `.env.local` file in the project root with your Firebase web app values:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=

# Optional: shows the "Try the demo" button (use a verified account)
VITE_DEMO_EMAIL=
VITE_DEMO_PASSWORD=
```

## 🗂️ Project structure

```
src/
  components/   # UI pieces: goals, groups, user, navbar
  constants/    # app constants and demo account config
  context/      # Auth context
  hooks/        # useGoals, useGroups
  pages/        # Dashboard, Groups, Settings, Login, Register...
  routes/       # ProtectedRoute
  firebase.js   # Firebase setup
  App.jsx
  main.jsx
```

## 🧱 Data model (goal example)

```json
{
  "title": "Study Chapter 5",
  "notes": "Focus on proofs",
  "category": "School",
  "dueDate": "2025-11-20T00:00:00.000Z",
  "completed": false,
  "createdAt": "serverTimestamp",
  "updatedAt": "serverTimestamp",
  "pointsAwarded": 0
}
```

## 🖼️ Screenshots

**Login**
![GoalTracker login](./src/assets/login.png)

**Dashboard**
![GoalTracker dashboard](./src/assets/dashboard.png)

**🏆 Leaderboard**
![GoalTracker leaderboard](./src/assets/leaderboard.png)
