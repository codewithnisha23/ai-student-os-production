# 🎓 Student OS – AI Smart Student Operating System

## 📌 Overview
Student OS is an AI-powered academic productivity platform designed to help students manage studies, tasks, notes, and last-minute exam preparation using artificial intelligence.

It acts as a **personal study assistant**, **task manager**, and **exam emergency SOS system**.

---

## 🚀 Key Features

### 🔐 Authentication
- JWT-based authentication
- Secure login & signup
- User-specific data isolation

---

### 🧠 AI Assistant
- Chat-based AI assistant (Groq + LLaMA)
- Stores full chat history per user
- Automatically converts AI responses into actionable tasks

---

### 📝 Task Management
- Manual task creation
- AI-generated tasks
- Priority detection (High / Medium / Low)
- Subject detection
- Due date support
- Completion toggle & delete

---

### 🚨 SOS Mode (Exam Emergency System)
- One-day / multi-day exam preparation plan
- AI-generated:
  - Timetable
  - Important questions
  - Revision strategy
- Auto task creation from SOS plan
- **PDF download of exam plan**

---

### 🔔 Reminders (Architecture Ready)
- Tasks contain dueDate
- Reminder hook structure implemented
- Extendable for:
  - Browser notifications
  - Email reminders
  - WhatsApp / SMS alerts

---

### 📊 Dashboard
- Overview of tasks
- SOS quick access
- AI assistant entry
- User profile display

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- Context API

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- PDFKit
- OpenAI (Groq API)

---

## 📂 Folder Structure

```text
student-ai-os/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   └── utils/
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── index.js
│
└── project_overview.md
