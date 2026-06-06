# 🧠 WellMind Portal

**WellMind Portal** is a modern web dashboard built for a mental health companion platform. It provides role-based interfaces for **Admins** and **Counselors**, along with a public landing page and authentication system.

The platform enables monitoring of user activity, mental health insights, smartwatch data, and AI-powered interactions through **MindBuddy**.

---

## ✨ Features

### 🌐 Public

* Landing page with product overview
* APK download section for mobile users
* Authentication (Login / Register)

### 🔐 Authentication

* Mock client-side authentication (Admin / Counselor roles)
* Role-based redirection
* Local storage session handling (prototype only)

### 🛠 Admin Dashboard

* Manage users and counselors
* View system-wide insights and analytics
* Monitor alerts and risk indicators
* Manage appointments and reports
* Community and engagement tracking

### 👨‍⚕️ Counselor Dashboard

* Manage assigned clients
* View client health and mental insights
* Access **MindBuddy AI chat history**
* Track appointments and sessions
* Add notes and manage profile

### 📊 Client Insights (Admin & Counselor)

* Smartwatch data integration:

  * Sleep
  * Heart rate
  * Oxygen level
  * Activity (steps)
* AI-driven insights from **MindBuddy**
* Risk detection and behavioral trends

---

## 🧱 Tech Stack

* **React 19**
* **TanStack Start + TanStack Router**
* **TanStack Query**
* **Vite**
* **Tailwind CSS v4**
* **Radix UI Primitives**
* **shadcn-style UI Components**
* **Nitro (Vercel deployment output)**

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

---

## 📜 Available Scripts

| Script              | Description                     |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start development server        |
| `npm run build`     | Build app + Nitro Vercel output |
| `npm run build:dev` | Build in development mode       |
| `npm run preview`   | Preview production build        |
| `npm run lint`      | Run ESLint                      |
| `npm run format`    | Format with Prettier            |

---

## 🧭 Routing

File-based routing using TanStack Router (`src/routes`):

### Public

* `/` — Landing page
* `/login` — Login
* `/register` — Counselor registration

### Admin

* `/admin`
* `/admin/users`
* `/admin/counselors`
* `/admin/appointments`
* `/admin/insights`
* `/admin/alerts`
* `/admin/community`
* `/admin/reports`
* `/admin/settings`

### Counselor

* `/counselor`
* `/counselor/clients`
* `/counselor/appointments`
* `/counselor/sessions`
* `/counselor/insights`
* `/counselor/alerts`
* `/counselor/notes`
* `/counselor/profile`

> ⚠️ `src/routeTree.gen.ts` is auto-generated. Do not edit manually.

---

## 📁 Project Structure

```text
src/
  components/      Shared UI components
  hooks/           Custom React hooks
  lib/             Mock data, auth logic, utilities
  routes/          File-based routes
  router.tsx       Router setup
  server.ts        Server entry
  start.ts         TanStack Start config
  styles.css       Global styles (Tailwind)
```

---

## 🔐 Authentication (Current)

* Client-side mock authentication using `localStorage`
* Role selection: **admin** or **counselor**
* Redirects to respective dashboards

### ⚠️ Production Recommendation

Replace with:

* Server-based authentication
* Secure session handling (JWT / cookies)
* Role-based access control (RBAC)
* Protected routes and APIs

---

## 🧠 MindBuddy AI Integration

* AI chatbot for mental health support
* Stores conversation history per user
* Accessible by Admin and Counselor
* Used for:

  * Emotional analysis
  * Behavioral insights
  * Risk detection

---

## ⌚ Smartwatch Data Integration

Supports health data via Health Connect / wearable devices:

* Sleep tracking
* Heart rate monitoring
* Oxygen level (SpO2)
* Step/activity tracking

Displayed with charts and insights for better decision-making.

---

## 🚀 Deployment (Vercel)

Configured using **Nitro** for Vercel deployment.

### Output directory:

```text
.vercel/output
```

### Vercel Settings:

* **Build Command:**

```bash
npm run build
```

* ❌ Do NOT set output directory to `dist`
* ✅ Use `.vercel/output` (auto-detected)

---

## 📌 Notes

* This project is currently in **prototype stage**
* Uses mock data and simplified auth
* Designed for scalability into a full production system

---

## 💡 Future Improvements

* Real backend integration (Node.js / Firebase / Supabase)
* Real-time chat and notifications
* Advanced analytics dashboard
* AI risk prediction models
* Mobile app sync improvements

---

## 👨‍💻 Author

Developed as part of the **WellMind mental health platform** initiative.
