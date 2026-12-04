const express = require("express");

const router = express.Router();

const {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    searchStudents,
    filterStudents,
    getStudentsWithPagination,
    getAdvancedStudents 
} = require("../controllers/studentController");

// POST - Create student
router.post("/", createStudent);

// GET - Fetch all students
router.get("/", getAllStudents);
// GET - Search students by name
router.get("/search", searchStudents);
// GET - Filter students by course
router.get("/filter", filterStudents);
// GET - Paginated students
router.get("/paginate", getStudentsWithPagination);
router.get("/advanced", getAdvancedStudents);
// get - by id
router.get("/:id", getStudentById);
// PUT - Update student
router.put("/:id", updateStudent);
// DELETE - Delete student
router.delete("/:id", deleteStudent);

module.exports = router;