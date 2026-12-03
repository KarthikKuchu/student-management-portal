const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, "Student name is required"],
        trim: true,
        minlength: [3, "Name must contain at least 3 characters"]
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
    },

    age: {
        type: Number,
        required: [true, "Age is required"],
        min: [1, "Age must be at least 1"],
        max: [100, "Age cannot exceed 100"]
    },

    course: {
        type: String,
        required: [true, "Course is required"],
        trim: true
    }

});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;