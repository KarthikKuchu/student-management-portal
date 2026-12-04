const Student = require("../models/Student");

// Create a new student
const createStudent = async (req, res) => {
    try {
        const { name, email, age, course } = req.body;

        const newStudent = new Student({
            name,
            email,
            age,
            course
        });

        const savedStudent = await newStudent.save();

        res.status(201).json({
            message: "Student created successfully",
            student: savedStudent
        });

    }catch (error) {

    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: "Validation failed",
            error: error.message
        });
    }

    if (error.code === 11000) {
        return res.status(400).json({
            message: "Email already exists"
        });
    }

    res.status(500).json({
        message: "Internal server error",
        error: error.message
    });
}
};

// Get all students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Students fetched successfully",
            students: students
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching students",
            error: error.message
        });
    }
};


// Get student by ID
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student fetched successfully",
            student: student
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching student",
            error: error.message
        });
    }
};

// Update student
const updateStudent = async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student: updatedStudent
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating student",
            error: error.message
        });
    }
};
// Delete student
const deleteStudent = async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully",
            student: deletedStudent
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting student",
            error: error.message
        });
    }
};

// Search students by name
const searchStudents = async (req, res) => {
    try {
        const name = req.query.name;

        const students = await Student.find({
            name: {
                $regex: name,
                $options: "i"
            }
        });

        res.status(200).json({
            message: "Search results fetched successfully",
            students: students
        });

    } catch (error) {
        res.status(500).json({
            message: "Error searching students",
            error: error.message
        });
    }
};
// Filter students by course
const filterStudents = async (req, res) => {
    try {
        const course = req.query.course;

        const students = await Student.find({
            course: {
                $regex: course,
                $options: "i"
            }
        });

        res.status(200).json({
            message: "Filtered students fetched successfully",
            students: students
        });

    } catch (error) {
        res.status(500).json({
            message: "Error filtering students",
            error: error.message
        });
    }
};
// Get students with pagination
const getStudentsWithPagination = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        const students = await Student.find()
            .skip(skip)
            .limit(limit);

        const totalStudents = await Student.countDocuments();

        const totalPages = Math.ceil(totalStudents / limit);

        res.status(200).json({
            message: "Students fetched successfully",
            currentPage: page,
            totalStudents: totalStudents,
            totalPages: totalPages,
            students: students
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching students",
            error: error.message
        });
    }
};
// Advanced student management
const getAdvancedStudents = async (req, res) => {
    try {

        // Step 1: Get query parameters
        const {
            search,
            course,
            minAge,
            maxAge,
            sortBy,
            order,
            page = 1,
            limit = 5
        } = req.query;
        // Step 2: Create an empty filter object
        const filter = {};
        // Step 3: Search by name, email or course
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { course: { $regex: search, $options: "i" } }
            ];
        }
        // Step 4: Filter by course
        if (course) {
            filter.course = {
                $regex: course,
                $options: "i"
            };
        }
        // Step 5: Filter by age
        if (minAge || maxAge) {
            filter.age = {};

            if (minAge) {
                filter.age.$gte = Number(minAge);
            }

            if (maxAge) {
                filter.age.$lte = Number(maxAge);
            }
        }
        // Step 6: Sort students
        const allowedSortFields = ["name", "email", "age", "course"];

        const selectedSortField = allowedSortFields.includes(sortBy)
            ? sortBy
            : "name";

        const sortOrder = order === "desc" ? -1 : 1;

        const sortOptions = {
            [selectedSortField]: sortOrder
        };
        // Step 7: Pagination
        const pageNumber = Math.max(1, Number(page) || 1);

        const pageSize = Math.min(100, Math.max(1, Number(limit) || 5));

        const skip = (pageNumber - 1) * pageSize;
        // Step 8: Fetch students
        const students = await Student.find(filter)
            .sort(sortOptions)
            .skip(skip)
            .limit(pageSize);
        // Step 9: Count matching students
        const totalStudents = await Student.countDocuments(filter);

        const totalPages = Math.ceil(totalStudents / pageSize);    
        // Step 10: Send response
        res.status(200).json({
            message: "Students fetched successfully",
            currentPage: pageNumber,
            totalStudents,
            totalPages,
            pageSize,
            students
        });
    } catch (error) {
        res.status(500).json({
            message: "Error fetching students",
            error: error.message
        });
    }
};
module.exports = { createStudent,getAllStudents,getStudentById,updateStudent
,deleteStudent,searchStudents,filterStudents,
getStudentsWithPagination,getAdvancedStudents
};