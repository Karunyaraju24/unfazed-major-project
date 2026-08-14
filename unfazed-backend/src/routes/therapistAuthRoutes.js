const express = require("express");


const {
  register,
  login
} = require("../controllers/authController");



const {
  getMyProfile,
  updateMyProfile,
  getTherapistBySlug,
  getTherapists,
  addAvailability,
  getMyAvailability,
  getPublicAvailability,
  removeAvailability

} = require("../controllers/therapistController");



const therapistProtect =
require("../middleware/authMiddleware");



const router = express.Router();



// ===============================
// AUTH ROUTES
// ===============================


// Therapist register
router.post(
  "/register",
  register
);


// Therapist login
router.post(
  "/login",
  login
);





// ===============================
// PUBLIC ROUTES
// ===============================


// Get all therapists
router.get(
  "/",
  getTherapists
);



// Get therapist profile by slug
router.get(
  "/profile/:slug",
  getTherapistBySlug
);



// Get public availability
router.get(
  "/availability/:therapistId",
  getPublicAvailability
);







// ===============================
// PROTECTED ROUTES
// ===============================



// Get my profile
router.get(
  "/profile",
  therapistProtect,
  getMyProfile
);



// Update profile
router.put(
  "/profile",
  therapistProtect,
  updateMyProfile
);





// ===============================
// AVAILABILITY
// ===============================



// Add availability
router.post(
  "/availability",
  therapistProtect,
  addAvailability
);



// Get my availability
router.get(
  "/availability",
  therapistProtect,
  getMyAvailability
);



// Remove availability
router.delete(
  "/availability",
  therapistProtect,
  removeAvailability
);



module.exports = router;