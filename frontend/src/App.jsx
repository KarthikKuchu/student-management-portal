
import { useState, useEffect, useCallback } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/students";

function App() {
  // ---------------- FORM STATES ----------------
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  // ---------------- STUDENT STATES ----------------
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);

  // ---------------- FILTER STATES ----------------
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("");
  const [minAge, setMinAge] = useState("");
  const [maxAge, setMaxAge] = useState("");

  // ---------------- SORT STATES ----------------
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");

  // ---------------- PAGINATION STATES ----------------
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalStudents, setTotalStudents] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // ---------------- APPLICATION STATES ----------------
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------- FETCH ADVANCED STUDENTS ----------------
  const getStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      // Create query parameters
      const params = new URLSearchParams();

      if (search.trim()) {
        params.append("search", search.trim());
      }

      if (courseFilter.trim()) {
        params.append("course", courseFilter.trim());
      }

      if (minAge !== "") {
        params.append("minAge", minAge);
      }

      if (maxAge !== "") {
        params.append("maxAge", maxAge);
      }

      params.append("sortBy", sortBy);
      params.append("order", order);
      params.append("page", page);
      params.append("limit", limit);

      // Call advanced API
      const response = await fetch(
        `${API_URL}/advanced?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch students");
      }

      // Update student records and pagination
      setStudents(data.students || []);
      setTotalStudents(data.totalStudents || 0);
      setTotalPages(data.totalPages || 0);

    } catch (error) {
      setError(error.message);
      setStudents([]);
      setTotalStudents(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  }, [
    search,
    courseFilter,
    minAge,
    maxAge,
    sortBy,
    order,
    page,
    limit
  ]);

  // Fetch whenever a filter, sorting option, or page changes
  useEffect(() => {
    getStudents();
  }, [getStudents]);

  // ---------------- RESET FORM ----------------
  const resetForm = () => {
    setName("");
    setEmail("");
    setAge("");
    setCourse("");
    setEditId(null);
  };

  // ---------------- ADD OR UPDATE STUDENT ----------------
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
          ? `${API_URL}/${editId}`
          : API_URL,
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

      // Return to first page to make the new or updated record easier to find
      setPage(1);

      // Fetch updated records
      await getStudents();

    } catch (error) {
      alert(error.message);
    }
  };

  // ---------------- EDIT STUDENT ----------------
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

  // ---------------- DELETE STUDENT ----------------
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/${id}`,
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

      // If the last record on a page is deleted,
      // move to the previous page when possible.
      if (students.length === 1 && page > 1) {
        setPage((previousPage) => previousPage - 1);
      } else {
        await getStudents();
      }

    } catch (error) {
      alert(error.message);
    }
  };

  // ---------------- FILTER CHANGE HANDLERS ----------------
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleCourseFilterChange = (e) => {
    setCourseFilter(e.target.value);
    setPage(1);
  };

  const handleMinAgeChange = (e) => {
    setMinAge(e.target.value);
    setPage(1);
  };

  const handleMaxAgeChange = (e) => {
    setMaxAge(e.target.value);
    setPage(1);
  };

  // ---------------- CLEAR FILTERS ----------------
  const clearFilters = () => {
    setSearch("");
    setCourseFilter("");
    setMinAge("");
    setMaxAge("");
    setSortBy("name");
    setOrder("asc");
    setPage(1);
  };

  // ---------------- DASHBOARD STATISTICS ----------------
  const totalCourses = new Set(
    students.map((student) => student.course?.toLowerCase())
  ).size;

  const averageAge =
    students.length > 0
      ? Math.round(
          students.reduce(
            (total, student) => total + Number(student.age),
            0
          ) / students.length
        )
      : 0;

  // ---------------- PAGINATION HANDLERS ----------------
  const goToPreviousPage = () => {
    if (page > 1) {
      setPage((previousPage) => previousPage - 1);
    }
  };

  const goToNextPage = () => {
    if (page < totalPages) {
      setPage((previousPage) => previousPage + 1);
    }
  };

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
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

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOPBAR */}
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

        {/* DASHBOARD */}
        <section id="dashboard" className="dashboard-section">

          {/* WELCOME */}
          <div className="welcome-section">
            <div>
              <h2>Welcome back, Admin! 👋</h2>
              <p>
                Here's what's happening in your student portal today.
              </p>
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

          {/* STATISTICS */}
          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon blue">♙</div>
              <p>Total Students</p>
              <h2>{totalStudents}</h2>
              <span className="stat-description">
                Matching student records
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">▤</div>
              <p>Courses on Current Page</p>
              <h2>{totalCourses}</h2>
              <span className="stat-description">
                Unique courses on this page
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">✓</div>
              <p>Average Age</p>
              <h2>{averageAge}</h2>
              <span className="stat-description">
                Current page only · Years
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">◷</div>
              <p>Total Pages</p>
              <h2>{totalPages}</h2>
              <span className="stat-description">
                Based on selected page size
              </span>
            </div>

          </div>

          {/* ADD / EDIT STUDENT FORM */}
          <section id="add-student" className="content-card">

            <div className="section-heading">
              <div>
                <h2>
                  {editId ? "Update Student" : "Add New Student"}
                </h2>

                <p>
                  {editId
                    ? "Modify the selected student's information."
                    : "Enter student details to register a new student."}
                </p>
              </div>

              {editId && (
                <button
                  className="cancel-button"
                  onClick={resetForm}
                >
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

                <button
                  type="button"
                  className="secondary-button"
                  onClick={resetForm}
                >
                  Clear Form
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  {editId ? "Update Student" : "+ Add Student"}
                </button>

              </div>

            </form>
          </section>

          {/* STUDENT RECORDS */}
          <section id="students" className="content-card">

            <div className="section-heading student-heading">
              <div>
                <h2>Student Records</h2>
                <p>
                  Search, filter, sort, and manage student records.
                </p>
              </div>
            </div>

            {/* ADVANCED FILTERS */}
            <div className="advanced-filters">

              <div className="filter-group search-filter">
                <label>Search Students</label>

                <input
                  type="text"
                  placeholder="Search name, email, or course..."
                  value={search}
                  onChange={handleSearchChange}
                />
              </div>

              <div className="filter-group">
                <label>Course</label>

                <input
                  type="text"
                  placeholder="Filter by course"
                  value={courseFilter}
                  onChange={handleCourseFilterChange}
                />
              </div>

              <div className="filter-group">
                <label>Minimum Age</label>

                <input
                  type="number"
                  placeholder="Min age"
                  min="1"
                  max="100"
                  value={minAge}
                  onChange={handleMinAgeChange}
                />
              </div>

              <div className="filter-group">
                <label>Maximum Age</label>

                <input
                  type="number"
                  placeholder="Max age"
                  min="1"
                  max="100"
                  value={maxAge}
                  onChange={handleMaxAgeChange}
                />
              </div>

              <div className="filter-group">
                <label>Sort By</label>

                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="name">Name</option>
                  <option value="email">Email</option>
                  <option value="age">Age</option>
                  <option value="course">Course</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Sort Order</label>

                <select
                  value={order}
                  onChange={(e) => {
                    setOrder(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>

              <div className="filter-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
              </div>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="error-message">
                {error}

                <button onClick={getStudents}>
                  Retry
                </button>
              </div>
            )}

            {/* TABLE */}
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
                  ) : students.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="empty-message">
                        No students found.
                      </td>
                    </tr>
                  ) : (
                    students.map((student) => (
                      <tr key={student._id}>

                        <td>
                          <div className="student-info">
                            <div className="student-avatar">
                              {student.name?.charAt(0).toUpperCase()}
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

            {/* PAGINATION */}
            <div className="pagination-section">

              <div className="table-footer">
                Showing {students.length} of {totalStudents} matching students
              </div>

              <div className="pagination-controls">

                <div className="page-size-control">
                  <label>Rows per page:</label>

                  <select
                    value={limit}
                    onChange={(e) => {
                      setLimit(Number(e.target.value));
                      setPage(1);
                    }}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                </div>

                <span className="page-information">
                  Page {totalPages === 0 ? 0 : page} of {totalPages}
                </span>

                <button
                  className="pagination-button"
                  onClick={goToPreviousPage}
                  disabled={page <= 1 || loading}
                >
                  Previous
                </button>

                <button
                  className="pagination-button"
                  onClick={goToNextPage}
                  disabled={page >= totalPages || loading}
                >
                  Next
                </button>

              </div>

            </div>

          </section>

        </section>

        {/* FOOTER */}
        <footer className="footer">
          © 2026 StudentHub. Student Management Portal.
        </footer>

      </main>

    </div>
  );
}

export default App;
