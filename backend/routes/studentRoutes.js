const express = require("express");
const studentController = require("../controllers/studentControllers");

const router = express.Router();

router.post("/", studentController.studentDetailsEntry);
router.get("/:id", studentController.getStudentById);
router.get("/", studentController.getStudents);
router.delete("/:id", studentController.deleteStudentById);
router.put("/:id", studentController.putStudentById);
module.exports = router;