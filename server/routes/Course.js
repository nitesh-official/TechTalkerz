// import the required modules
const express = require("express");
const router = express.Router();

// Import the controllers

//import course controller
const {
    createCourse,
    getAllCourses,
    getCourseDetails,
    getFullCourseDetails,
    editCourse,
    getInstructorCourses,
    deleteCourse,
} = require("../controllers/Course");

//categories controller
const {
    showAllCategories,
    createCategory,
    categoryPageDetails
} = require('../controllers/Category');

//section controller
const {
    createSection,
    updateSection,
    deleteSection
} = require('../controllers/Section');

//sub-section controller
const {
    createSubSection,
    updateSubSection,
    deleteSubSection
} = require('../controllers/Subsection');

//rating contoller
const {
    createRating,
    getAverageRating,
    getAllRatingReview
} = require('../controllers/RatingAndReview');

const {
  updateCourseProgress,
  getProgressPercentage,
} = require("../controllers/courseProgress")

// Importing Middlewares
const {
    auth,
    isInstructor,
    isStudent,
    isAdmin
} = require('../middlewares/auth');

//course routes

//Courses can only be Created by instructor
router.post("/createCourse", auth, isInstructor, createCourse);

// Edit Course routes
router.post("/editCourse", auth, isInstructor, editCourse)

router.post("/addSection", auth, isInstructor, createSection);

router.post("/updateSection", auth, isInstructor, updateSection);

router.post("/deleteSection", auth, isInstructor, deleteSection);

router.post("/updateSubSection", auth, isInstructor, updateSubSection);

router.post("/deleteSubSection", auth, isInstructor, deleteSubSection);

router.post("/addSubSection", auth, isInstructor, createSubSection);

// Get all Courses Under a Specific Instructor
router.get("/getInstructorCourses", auth, isInstructor, getInstructorCourses)

// Get all Registered Courses
router.get("/getAllCourses", getAllCourses)
// Get Details for a Specific Courses
router.post("/getCourseDetails", getCourseDetails)
// Get Details for a Specific Courses
router.post("/getFullCourseDetails", auth, getFullCourseDetails)
// To Update Course Progress
router.post("/updateCourseProgress", auth, isStudent, updateCourseProgress)
// To get Course Progress
// router.post("/getProgressPercentage", auth, isStudent, getProgressPercentage)
// Delete a Course
router.delete("/deleteCourse", deleteCourse)



//categories routes
router.post("/createCategory", auth, isAdmin, createCategory);
router.get("/showAllCategories", showAllCategories);
router.post("/getCategoryPageDetails", categoryPageDetails);    

//rating and Review routes
router.post("/createRating", auth, isStudent, createRating);
router.get("/getAverageRating", getAverageRating);
router.get("/getReviews", getAllRatingReview);

module.exports = router;