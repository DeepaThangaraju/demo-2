const studentModel = require("../models/student");

const studentDetailsEntry = async (req, res) => {
    const { name, age, qualification, email, course, address } = req.body;
    try {
        if (!name || !age || !qualification || !email || !course || !address) {
            return res.status(400).json({ message: "Please enter all details" });
        }
        const student = {
            name,
            age,
            qualification,
            email,
            course,
            address
        }

        const newStudent = new studentModel(student);
        await newStudent.save();
        return res.status(201).json({ message: "Student are entered", data: newStudent })
    } catch (err) {
        return res.status(500).json({ error: err })
    }
}

const getStudentById = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({ message: "Id not found" })
        }
        const student = await studentModel.findById({ _id: id });
        return res.status(200).json({ message: "User found", data: student })
    } catch (err) {
        return res.status(500).json({ message: err })
    }
}

const deleteStudentById = async (req, res) => {
    const id = req.params.id;
    console.log(id);
    if (!id) {
        return res.status(404).json({ message: "Id not found" })
    }
    await studentModel.deleteOne({ _id: id });
    const students = await studentModel.find();
    return res.status(200).json({ message: "Deleted Successfully", data: students })
}

const getStudents = async (req, res) => {
    try {
        const students = await studentModel.find();
        return res.status(200).json({ message: "Students found", data: students })
    } catch (err) {
        return res.status(500).json({ message: err })
    }
}

const putStudentById = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({ message: "Id not found" })
        }
     
        const { name, age, email, course, qualification, address } = req.body;
        const student = await studentModel.updateOne({ _id: id }, {
            name,
            age,
            email,
            course,
            address,
            qualification
        })
        if (!student) {
            return res.status(404).json({ message: "Student not updated" })
        }
        return res.status(200).json({ message: "Data updated", data: student });
    } catch (err) {
        return res.status(500).json({ message: err })
    }
}

module.exports = { studentDetailsEntry, getStudentById, getStudents, deleteStudentById,putStudentById };