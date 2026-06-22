# 🧠 StudyFlow – Smart Notes & Revision Tracker

<div align="center">
  <br/>
  <a href="https://github.com/ayushkumarpandey/studyflow"><img src="https://img.shields.io/github/stars/ayushkumarpandey/studyflow?style=social" alt="GitHub stars"/></a>
  <a href="https://github.com/ayushkumarpandey/studyflow/issues"><img src="https://img.shields.io/github/issues/ayushkumarpandey/studyflow" alt="Issues"/></a>
  <a href="https://github.com/ayushkumarpandey/studyflow/blob/main/LICENSE"><img src="https://img.shields.io/github/license/ayushkumarpandey/studyflow" alt="License"/></a>
</div>

> **All‑in‑one web app to capture notes, organise them, add tasks, track your streaks, use focus timers, and crush revisions with data‑driven insights.**

---

![StudyFlow dashboard](docs/ay-dashboard.png)
<p align="center">
  <img src="docs/ay-revision.png" alt="Revision – Pie Charts" width="45%"/>
  <img src="docs/ay-notes-.png" alt="Notes Page" width="45%"/>
</p>
<p align="center">
  <em>Vibrant Indigo & Cobalt theme · Full‑stack TypeScript · Mobile‑first design</em>
</p>

---

## ✨ Features

| Category            | Highlights                                                                                                                                |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Productivity**    | 📝 Rich‑text **note editor**  ·  🗂️ **Folder / tag** organisation · 📑 **PDF import** & in‑app viewer                                     |
| **Task & Revision** | ✔️ **Task manager** integrated into every note · 📅 **Revision calendar** that tells you exactly what to review each day                  |
| **Analytics**       | 📊 **Advanced dashboard** – dynamic charts (day / month / year, category‑wise) to visualise tasks done & pending                          |
| **Smart Queue**     | 🚀 **Revision queue** prioritises work using spaced‑repetition principles                                                                 |
| **Focus Tools**     | ⏱️ **Pomodoro Study Timer** – built-in focus and break intervals · 🔥 **Daily Study Streak** – tracks your revision consistency            |
| **User Experience** | 🌓 **Light / dark** themes · 🔍 Blazing‑fast **search & filters** · 💜 **Vibrant Indigo & Cobalt** color palette                          |
| **Security & Sync** | 🔑 Secure **JWT auth** + refresh tokens · ☁️ Synchronised MERN Architecture                                                                |


---

## 🏗️ Tech Stack

| Layer        | Tech                                                   | Why?                               |
| ------------ | ------------------------------------------------------ | ---------------------------------- |
| **Frontend** | React 18 · TypeScript · Vite · TailwindCSS · shadcn/ui | Fast, type‑safe, beautiful UI      |
| **Backend**  | Node.js · Express                                      | Lightweight REST API               |
| **Database** | MongoDB + Mongoose                                     | Flexible, JSON‑friendly data model |
| **Auth**     | JWT + bcrypt                                           | Proven, stateless security         |
| **DevOps**   | GitHub Actions · ESLint                                | CI / code quality                  |


---

## 🛠️ Local Setup

```bash
# Clone the repo
$ git clone https://github.com/ayushkumarpandey/studyflow.git
$ cd studyflow

# Install client deps & run
$ npm i && npm run dev                # http://localhost:8080

# Install server deps & run API
$ cd server
$ npm i && npm run dev                # http://localhost:5000
```

### Environment Variables

Create `server/.env`:

```dotenv
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/studyflow
JWT_SECRET=superSecret
EMAIL_USER=example@gmail.com
EMAIL_PASS=app_password
```

---

## 📂 Project Structure

```
├── src/               # React + TS frontend
│   ├── components/    # PomodoroTimer, StudyStreak, Navbar, etc.
│   ├── pages/         # Dashboard, Notes, Login, Signup…
│   ├── hooks/
│   └── ...
├── server/            # Express backend
│   ├── models/
│   ├── routes/
│   └── utils/
│   └── server.js      # Main Express app
└── docs/              # Screenshots / assets
```

---

## 📜 License

Distributed under the MIT License.

---

## 📫 Contact

* Project Link: [https://github.com/ayushkumarpandey/studyflow](https://github.com/ayushkumarpandey/studyflow)

---

> Made with ❤️ by [Ayush Pandey](https://github.com/ayushkumarpandey) – because studying shouldn't be boring.
