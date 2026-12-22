const Course = require("../models/Course");
const Instructor = require("../models/Instructor"); // FIX: teacher's code uses Instructor but it was never imported

// FIX: defined at the top, because a const arrow function can't be called before it is defined
const updateInstructorsCoursesTaught = async () => {
  // Step 1: Get all the instructors (need their ids - to pass into courses filter)
  const allInstructors = await Instructor.find();
  // Step 2: Use .map() to iterate through all the instructors
  allInstructors.map(async (instructor) => {
    // Step 3: Get the ID of each individual instructor on each iteration
    const instructorId = instructor._id;
    // Step 4: Get the courses taught by the instructors based on ID
    const coursesTaughtByInstructor = await Course.find({
      instructor: instructorId,
    }); // Find all courses taught by same instructor
    // Step 5: The same, get the number of courses taught with .length
    const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses
    // Step 6: Update the instructors' details with findByIdAndUpdate
    await Instructor.findByIdAndUpdate(instructorId, {
      coursesTaught: numberOfCourses,
    });
  });
};

exports.getCourses = async (req, res) => {
  const allCourses = await Course.find().populate("instructor");
  res.json(allCourses);
};

exports.getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id).populate("instructor");
  res.json(course);
};

exports.createCourse = async (req, res) => {
  const newCourse = new Course(req.body);
  await newCourse.save();

  const instructorId = req.body.instructor;

  // The code below is to update the instructor's coursesTaught
  // Step 1: Find out which courses are taught by the instructor
  // Step 2: Get the count of the number of courses
  // Step 3: Get the instructor by the given ID in req.body, or refer to the instructorId
  // Step 4: Update the coursesTaught of the instructor
  // Step 5: Call .save() to update the instructor's details

  const coursesTaughtByInstructor = await Course.find({
    instructor: instructorId,
  }); // Find all courses taught by same instructor
  const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses

  const instructor = await Instructor.findById(instructorId); // Find the instructor
  instructor.coursesTaught = numberOfCourses; // Update his number of courses taught based on latest number
  await instructor.save(); // FIX: Step 5 was missing, without this the update is never saved

  res.json(newCourse);
};

exports.updateCourse = async (req, res) => {
  const courseId = req.params.id;
  const course = await Course.findById(courseId);

  const {
    title,
    instructor: instructorId,
    startDate,
    endDate,
    subject,
    description,
    enrollmentCount,
  } = req.body;

  if (title !== undefined) course.title = title;
  if (startDate !== undefined) course.startDate = startDate;
  if (endDate !== undefined) course.endDate = endDate;
  if (subject !== undefined) course.subject = subject;
  if (description !== undefined) course.description = description;
  if (enrollmentCount !== undefined) course.enrollmentCount = enrollmentCount;
  if (instructorId !== undefined) course.instructor = instructorId; // FIX: was "= instructor" (undefined variable)

  await course.save(); // FIX: added await, so the save finishes before we recount

  if (instructorId !== undefined) {
    await updateInstructorsCoursesTaught(); // FIX: added await
  }
  res.json(course);
};

exports.deleteCourse = async (req, res) => {
  const courseId = req.params.id;
  const deletedCourse = await Course.findByIdAndDelete(courseId);
  const remainingCourses = await Course.find();
  const response = {
    message: "Course deleted",
    deletedCourses: deletedCourse,
    remainingCourses: remainingCourses,
  };
  await updateInstructorsCoursesTaught()
  res.json(response);
};