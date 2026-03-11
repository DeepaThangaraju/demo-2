const mongoose = require("mongoose");


const studentSchema = new mongoose.Schema({
    name: { type: String, min: 5, required: true },
    age: { type: Number, required: true },
    qualification: { type: String, required: true },
    email: { type: String, required: true },
    course: { type: [String], required: true },
    address: {
        city: { type: String, required: true },
        state: { type: String, required: true }
    },
}, {
    timestamps: true
})

const studentModel = mongoose.model("students", studentSchema);

module.exports = studentModel;