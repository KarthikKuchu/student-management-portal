
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  // Application states
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all students
  const getStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/students"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch students");
      }

      setStudents(data.students || []);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load students when page opens
  useEffect(() => {
    getStudents();
  }, []);

  // Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    const studentData = {
      name,
      email,
      age: Number(age),
      course
    };

    try {
      const response = await fetch(
        editId
          ? `http://localhost:5000/api/students/${editId}`
          : "http://localhost:5000/api/students",
        {
          method: editId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(studentData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      alert(
        editId
          ? "Student updated successfully!"
          : "Student added successfully!"
      );

      resetForm();
      await getStudents();

    } catch (error) {
      alert(error.message);
    }
  };

  // Reset form
  const resetForm = () => {
    setName("");
    setEmail("");
    setAge("");
    setCourse("");
    setEditId(null);
  };

  // Load student details for editing
  const editStudent = (student) => {
    setEditId(student._id);
    setName(student.name);
    setEmail(student.email);
    setAge(String(student.age));
    setCourse(student.course);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete student
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete student");
      }

      alert("Student deleted successfully!");

      if (editId === id) {
        resetForm();
      }

      await getStudents();

    } catch (error) {
      alert(error.message);
    }
  };

  // Search students
  const filteredStudents = students.filter((student) => {
    const searchValue = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchValue) ||
      student.email.toLowerCase().includes(searchValue) ||
      student.course.toLowerCase().includes(searchValue)
    );
  });

  // Dashboard statistics
  const totalStudents = students.length;

  const totalCourses = new Set(
    students.map((student) => student.course.toLowerCase())
  ).size;

  const averageAge =
    totalStudents > 0
      ? Math.round(
          students.reduce(
            (total, student) => total + Number(student.age),
            0
          ) / totalStudents
        )
      : 0;

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>StudentHub</h2>
            <span>Management Portal</span>
          </div>
        </div>

        <div className="sidebar-menu">
          <p className="menu-label">MAIN MENU</p>

          <a href="#dashboard" className="menu-item active">
            <span>▦</span> Dashboard
          </a>

          <a href="#students" className="menu-item">
            <span>♙</span> Students
          </a>

          <a href="#add-student" className="menu-item">
            <span>＋</span> Add Student
          </a>
        </div>

        <div className="sidebar-bottom">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>Admin Account</span>
          </div>
        </div>

      </aside>

      {/* Main content */}
      <main className="main-content">

        {/* Top navigation */}
        <header className="topbar">
          <div>
            <p className="breadcrumb">Pages / Dashboard</p>
            <h1>Student Dashboard</h1>
          </div>

          <div className="topbar-right">
            <div className="online-status">
              <span className="status-dot"></span>
              System Online
            </div>
            <div className="profile-circle">A</div>
          </div>
        </header>

        {/* Dashboard */}
        <section id="dashboard" className="dashboard-section">

          <div className="welcome-section">
            <div>
              <h2>Welcome back, Admin! 👋</h2>
              <p>Here's what's happening in your student portal today.</p>
            </div>

            <button
              className="primary-button"
              onClick={() => {
                resetForm();
                document.getElementById("add-student").scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              + Add New Student
            </button>
          </div>

          {/* Statistics cards */}
          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon blue">♙</div>
              <p>Total Students</p>
              <h2>{totalStudents}</h2>
              <span className="stat-description">Registered students</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">▤</div>
              <p>Total Courses</p>
              <h2>{totalCourses}</h2>
              <span className="stat-description">Available courses</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">✓</div>
              <p>Average Age</p>
              <h2>{averageAge}</h2>
              <span className="stat-description">Years</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">◷</div>
              <p>Records</p>
              <h2>{totalStudents}</h2>
              <span className="stat-description">Total records stored</span>
            </div>

          </div>

          {/* Add / Edit student form */}
          <section id="add-student" className="content-card">

            <div className="section-heading">
              <div>
                <h2>{editId ? "Update Student" : "Add New Student"}</h2>
                <p>
                  {editId
                    ? "Modify the selected student's information."
                    : "Enter student details to register a new student."}
                </p>
              </div>

              {editId && (
                <button className="cancel-button" onClick={resetForm}>
                  Cancel Editing
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="student-form">

              <div className="form-grid">

                <div className="form-group">
                  <label>Student Name</label>
                  <input
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    minLength={3}
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    placeholder="Enter age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    min="1"
                    max="100"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Course</label>
                  <input
                    type="text"
                    placeholder="Enter course name"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                  />
                </div>

              </div>

              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={resetForm}>
                  Clear Form
                </button>

                <button type="submit" className="primary-button">
                  {editId ? "Update Student" : "+ Add Student"}
                </button>
              </div>

            </form>
          </section>

          {/* Student table */}
          <section id="students" className="content-card">

            <div className="section-heading student-heading">
              <div>
                <h2>Student Records</h2>
                <p>Manage and view all registered students.</p>
              </div>

              <div className="search-box">
                <span>⌕</span>
                <input
                  type="text"
                  placeholder="Search students..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="error-message">
                {error}
                <button onClick={getStudents}>Retry</button>
              </div>
            )}

            <div className="table-container">

              <table>
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>EMAIL ADDRESS</th>
                    <th>AGE</th>
                    <th>COURSE</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>

                  {loading ? (
                    <tr>
                      <td colSpan="5" className="empty-message">
                        Loading students...
                      </td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="empty-message">
                        No students found.
                      </td>
                    </tr>
                  ) : (

                    filteredStudents.map((student) => (

                      <tr key={student._id}>

                        <td>
                          <div className="student-info">
                            <div className="student-avatar">
                              {student.name.charAt(0).toUpperCase()}
                            </div>
                            <strong>{student.name}</strong>
                          </div>
                        </td>

                        <td>{student.email}</td>

                        <td>{student.age}</td>

                        <td>
                          <span className="course-badge">
                            {student.course}
                          </span>
                        </td>

                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-button"
                              onClick={() => editStudent(student)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-button"
                              onClick={() => deleteStudent(student._id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>

                      </tr>

                    ))

                  )}

                </tbody>
              </table>

            </div>

            <div className="table-footer">
              Showing {filteredStudents.length} of {totalStudents} students
            </div>

          </section>

        </section>

        <footer className="footer">
          © 2026 StudentHub. Student Management Portal.
        </footer>

      </main>

    </div>
  );
}

export default App;
