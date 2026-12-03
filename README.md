# Student Management Portal

A full-stack Student Management Portal built using React.js, Node.js, Express.js, and MongoDB. This application allows users to manage student records through a responsive dashboard.

## 🚀 Features

- **Student Management:** Add, view, update, and delete student records.
- **Dashboard:** View student statistics, including total students, courses, and average age.
- **Search Students:** Search student records by name, email, or course.
- **Course Filtering:** Filter students based on their course.
- **Pagination:** Display student records across multiple pages.
- **Form Validation:** Validate student information before saving.
- **Responsive UI:** Dashboard interface designed for different screen sizes.
- **REST API:** Backend APIs built using Express.js and MongoDB.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

## 📁 Project Structure

```text
Student-Management-Portal/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/KarthikKuchu/student-management-portal.git
```

### 2. Navigate to the Project

```bash
cd student-management-portal
```

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure your MongoDB connection string and server port.

Use the environment variable names expected by your backend code.

Start the backend:

```bash
npm run dev
```

Backend server:

```text
http://localhost:5000
```

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend application:

```text
http://localhost:5173
```

## 🔗 API Endpoints

Base URL: `http://localhost:5000/api/students`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Add a student |
| GET | `/` | Get all students |
| GET | `/:id` | Get student by ID |
| PUT | `/:id` | Update student |
| DELETE | `/:id` | Delete student |
| GET | `/search` | Search students |
| GET | `/filter` | Filter students |
| GET | `/paginate` | Paginate student records |

## 🔐 Environment Variables

Keep your MongoDB connection credentials inside the backend `.env` file.

**Never upload `.env` files or database passwords to GitHub.**

## 👨‍💻 Author

**Karthik Kuchu**

- GitHub: https://github.com/KarthikKuchu

## 📌 Repository

https://github.com/KarthikKuchu/student-management-portal

---

If you find this project useful, feel free to explore the repository!
