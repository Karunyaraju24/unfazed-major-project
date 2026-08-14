const express = require("express");

const {
  bookAppointment,
  getUserAppointments,
  getTherapistAppointments,
  updateAppointmentStatus,
  cancelAppointment
} = require("../controllers/appointmentController");

const userProtect = require("../middleware/userAuthMiddleware");
const therapistProtect = require("../middleware/authMiddleware");


const router = express.Router();


// User books appointment
router.post(
  "/book",
  userProtect,
  bookAppointment
);


// User views appointments
router.get(
  "/user",
  userProtect,
  getUserAppointments
);


// Therapist views appointments
router.get(
  "/therapist",
  therapistProtect,
  getTherapistAppointments
);


// Therapist updates appointment status
router.put(
  "/:id/status",
  therapistProtect,
  updateAppointmentStatus
);

// User cancels appointment
router.put(
  "/:id/cancel",
  userProtect,
  cancelAppointment
);

module.exports = router;