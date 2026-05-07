# 🎓 SyncSarthi – Manager of 3 Dimensions of Education

> A full-stack MERN platform unifying Students, Educators, and Parents in one powerful dashboard.

---

## ✨ Features

| Role | Features |
|------|----------|
| 🎓 **Student** | Profile, Materials, Attendance, Quizzes, Fees, Self-Study Todo, Find Educators |
| 👨‍🏫 **Educator** | Student Management, Attendance + CSV Export, Content Upload, Quiz Generator, Fees, Announcements |
| 👨‍👩‍👦 **Parent** | Link Child, View Attendance, Pay Fees, Notifications |

---

## 🧱 Tech Stack

- **Frontend**: React 18, React Router v6, Axios, Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + OTP Verification
- **File Uploads**: Multer
- **Styling**: Custom CSS Design System (no external UI library)

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- npm or yarn

---

### 1. Clone / Extract the project

```bash
cd syncsarthi
```

### 2. Install all dependencies

```bash
# Install root deps
npm install

# Install server deps
cd server && npm install

# Install client deps
cd ../client && npm install
```

### 3. Configure environment

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/syncsarthi
JWT_SECRET=syncsarthi_super_secret_jwt_key_2024
CLIENT_URL=http://localhost:3000
```

### 4. Seed the database (optional but recommended)

```bash
cd server
node seed.js
```

This creates demo accounts:

| Role | Username | Password |
|------|----------|----------|
| 👨‍🏫 Educator | `teacher1` | `pass123` |
| 👨‍🏫 Educator | `teacher2` | `pass123` |
| 🎓 Student | `student1` | `pass123` |
| 🎓 Student | `student2` | `pass123` |
| 👨‍👩‍👦 Parent | `parent1` | `pass123` |

### 5. Run the application

**Terminal 1 – Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 – Frontend:**
```bash
cd client
npm start
```

App runs at: **http://localhost:3000**  
API runs at: **http://localhost:5000**

---

## 📁 Project Structure

```
syncsarthi/
├── client/                   # React Frontend
│   └── src/
│       ├── components/
│       │   ├── common/       # Sidebar, Notifications
│       │   ├── student/      # All student components
│       │   ├── educator/     # All educator components
│       │   └── parent/       # All parent components
│       ├── context/          # AuthContext
│       ├── pages/            # Route-level pages
│       └── utils/            # Axios instance
│
└── server/                   # Node.js Backend
    ├── config/               # DB connection
    ├── controllers/          # Auth controller
    ├── middleware/           # JWT auth, Multer upload
    ├── models/               # Mongoose schemas
    ├── routes/               # Express routes
    └── seed.js               # Sample data seeder
```

---

## 🔐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/verify-otp` | Verify OTP |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

### Students
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students/:id` | Get student profile |
| PUT | `/api/students/profile` | Update profile |
| POST | `/api/students/todo` | Add todo item |

### Educators
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/educators` | Search educators |
| GET | `/api/educators/:id` | Get educator profile |
| PUT | `/api/educators/profile` | Update profile |
| POST | `/api/educators/:id/subscribe` | Subscribe to educator |
| GET | `/api/educators/students/enrolled` | Get enrolled students |

### Content
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/content` | Upload content |
| GET | `/api/content/student` | Get student content |
| GET | `/api/content/educator` | Get educator content |
| POST | `/api/content/:id/submit` | Submit assignment |

### Attendance
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/attendance` | Mark attendance |
| GET | `/api/attendance/educator` | Get educator's records |
| GET | `/api/attendance/student` | Get student's records |
| GET | `/api/attendance/export` | Export as CSV |

### Quiz
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/quiz` | Create quiz |
| GET | `/api/quiz/student` | Get quizzes for student |
| POST | `/api/quiz/:id/submit` | Submit quiz attempt |

### Fees
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/fees` | Create fee record |
| GET | `/api/fees/student` | Student fee records |
| GET | `/api/fees/educator` | Educator fee records |
| PUT | `/api/fees/:id/pay` | Mark as paid |

---

## 🎨 Design System

- **Colors**: Deep navy (`#0F0F1A`) background + indigo/purple gradients
- **Typography**: Syne (headings) + DM Sans (body)
- **Style**: Glassmorphism cards, smooth animations, sidebar navigation
- **Responsive**: Mobile-first grid system

---

## 🔮 Future Enhancements

- [ ] Real-time chat (Socket.io)
- [ ] Video call integration (WebRTC)
- [ ] Google/Apple OAuth
- [ ] Push notifications
- [ ] Admin panel
- [ ] PDF report generation
- [ ] Mobile app (React Native)

---
# SyncSarthi
# A product by SWS - SyncWithSiddharth 
