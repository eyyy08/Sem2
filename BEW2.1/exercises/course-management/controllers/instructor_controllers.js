const Instructor = require("../models/Instructor");

exports.getInstructors = async (req, res) => {
  res.json(await Instructor.find());
};

exports.getInstructorById = async (req, res) => {
  res.json(await Instructor.findById(req.params.id)); // FIX: teacher's version was missing "=" and "async"
};

exports.createInstructor = async (req, res) => {
  const instructor = await Instructor.create(req.body);
  // FIX: removed instructor.save(), because .create() already saves to the database
  res.json(instructor);
};

exports.updateInstructor = async (req, res) => {
  const instructorId = req.params.id;
  const instructor = await Instructor.findById(instructorId);

  const { name, qualification, profile, coursesTaught } = req.body;

  if (name !== undefined) instructor.name = name;
  if (qualification !== undefined) instructor.qualification = qualification;
  if (profile !== undefined) instructor.profile = profile;
  if (coursesTaught !== undefined) instructor.coursesTaught = coursesTaught;

  await instructor.save(); // FIX: added await
  res.json(instructor);
};

exports.deleteInstructor = async (req, res) => {
  const instructorId = req.params.id;
  const deletedInstructor = await Instructor.findByIdAndDelete(instructorId); // FIX: variable name typo (deletedinstructor)
  const remainingInstructors = await Instructor.find();
  const response = {
    message: "Instructor deleted",
    deletedInstructor: deletedInstructor,
    remainingInstructors: remainingInstructors,
  };
  res.json(response);
};