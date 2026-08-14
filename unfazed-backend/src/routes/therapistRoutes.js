const express = require("express");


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
// PUBLIC THERAPIST ROUTES
// ===============================


// Get all therapists
router.get(
  "/",
  getTherapists
);



// Get public availability
// IMPORTANT: keep this before slug route

router.get(
  "/availability/:therapistId",
  getPublicAvailability
);



// Get therapist profile by slug

router.get(
  "/profile/:slug",
  getTherapistBySlug
);






// ===============================
// PROTECTED THERAPIST ROUTES
// ===============================



// Get my profile

router.get(
  "/profile",
  therapistProtect,
  getMyProfile
);




// Update my profile

router.put(
  "/profile",
  therapistProtect,
  updateMyProfile
);






// ===============================
// AVAILABILITY MANAGEMENT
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