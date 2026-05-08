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

<img width="1440" height="608" alt="Screenshot 2026-05-08 at 4 20 15 PM" src="https://github.com/user-attachments/assets/b543a8ee-d0f1-4ca2-9205-faf6417bbe3d" />

<img width="1440" height="608" alt="Screenshot 2026-05-08 at 4 20 15 PM" src="https://github.com/user-attachments/assets/a241d9de-5070-423f-b9dc-acc162a2af43" />


<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 18 34 PM" src="https://github.com/user-attachments/assets/aa01c4d1-cd5b-4c38-8a9f-31d7a6cf1e15" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 17 19 PM" src="https://github.com/user-attachments/assets/6527c711-4eb7-402e-a4c4-3c5720fbe8f5" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 17 12 PM" src="https://github.com/user-attachments/assets/52cc8166-ab7c-4835-9f19-5dc388ae627a" />
<img width="1440" height="778" alt="Screenshot 2026-05-08 at 4 12 46 PM" src="https://github.com/user-attachments/assets/8ceaf443-bcee-47c0-922b-e99692eea135" />
<img width="1440" height="808" alt="Screenshot 2026-05-08 at 4 12 22 PM" src="https://github.com/user-attachments/assets/0a450d48-7fe5-4d23-8469-d8bcec6f2305" />
<img width="1440" height="608" alt="Screenshot 2026-05-08 at 4 21 59 PM" src="https://github.com/user-attachments/assets/010fdfb9-5355-4679-952d-d5ffd37c2489" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 18 27 PM" src="https://github.com/user-attachments/assets/45fa9d59-8cc6-4f78-abe8-be534fcd7e15" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 17 06 PM" src="https://github.com/user-attachments/assets/9e94f5b2-b0ec-4247-9076-05bed1716f5b" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 18 41 PM" src="https://github.com/user-attachments/assets/278b08f3-5de5-4e36-a683-a6c6f6e06360" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 16 06 PM" src="https://github.com/user-attachments/assets/9ff18082-0f9a-4efd-b171-9b1945262f6d" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 18 54 PM" src="https://github.com/user-attachments/assets/bea936ef-0bf3-4bba-bfc7-607ff0d63a2e" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 18 47 PM" src="https://github.com/user-attachments/assets/716cb5c8-b3d0-4592-b97c-b7f0e3d1b095" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 17 58 PM" src="https://github.com/user-attachments/assets/a2cd3dc9-b048-438b-8a30-5d18d1549174" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 17 43 PM" src="https://github.com/user-attachments/assets/2efca5df-2ff9-4c6f-80e0-a28a08428770" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 16 19 PM" src="https://github.com/user-attachments/assets/c2893c26-beb4-4d1c-9fbf-8a039638c3c6" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 18 11 PM" src="https://github.com/user-attachments/assets/aa17adc2-1227-4471-91d9-a01edc988cf1" />
<img width="1440" height="608" alt="Screenshot 2026-05-08 at 4 21 43 PM" src="https://github.com/user-attachments/assets/c3b727ff-03ba-4124-a9a5-6b68bffeb7e2" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 18 04 PM" src="https://github.com/user-attachments/assets/0c8d0541-47f3-4c7a-b51c-e965c57bdb4b" />
<img width="1440" height="519" alt="Screenshot 2026-05-08 at 4 17 26 PM" src="https://github.com/user-attachments/assets/e8d43e7d-6af7-43ee-b8ab-00cbc6260525" />
<img width="1440" height="608" alt="Screenshot 2026-05-08 at 4 20 15 PM" src="https://github.com/user-attachments/assets/ace81483-8276-4e61-aa34-7e6eaa975237" />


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
