const express = require("express");
const router = express.Router();
const course_controller = require("../controllers/course_controllers");

router.get("/", course_controller.getCourses);
router.get("/:id", course_controller.getCourseById);
router.post("/", course_controller.createCourse);
router.put("/:id", course_controller.updateCourse);
router.delete("/:id", course_controller.deleteCourse);

module.exports = router;