const Appointment = require("../models/Appointment");
const Therapist = require("../models/Therapist");


// =====================================================
// BOOK APPOINTMENT
// =====================================================

const bookAppointment = async (req, res) => {

  try {

    const {
      therapistId,
      date,
      time,
      notes
    } = req.body;


    // -----------------------------------------------
    // Required fields
    // -----------------------------------------------

    if (!therapistId || !date || !time) {

      return res.status(400).json({
        message:
          "Therapist, date and time are required"
      });

    }


    // -----------------------------------------------
    // Check therapist
    // -----------------------------------------------

    const therapist =
      await Therapist.findById(
        therapistId
      );


    if (!therapist) {

      return res.status(404).json({
        message:
          "Therapist not found"
      });

    }


    // -----------------------------------------------
    // Check availability date
    // -----------------------------------------------

    const availabilityDate =
      therapist.availability.find(
        (item) =>
          item.date === date
      );


    if (!availabilityDate) {

      return res.status(400).json({
        message:
          "This date is not available"
      });

    }


    // -----------------------------------------------
    // Check availability time
    // -----------------------------------------------

    const slotExists =
      availabilityDate.times.includes(
        time
      );


    if (!slotExists) {

      return res.status(400).json({
        message:
          "This time slot is not available"
      });

    }


    // -----------------------------------------------
    // Prevent duplicate booking
    // -----------------------------------------------

    const existingAppointment =
      await Appointment.findOne({

        therapist: therapistId,

        date,

        time,

        status: {
          $in: [
            "pending",
            "confirmed"
          ]
        }

      });


    if (existingAppointment) {

      return res.status(400).json({

        message:
          "This time slot is already booked"

      });

    }


    // -----------------------------------------------
    // Create appointment
    // -----------------------------------------------

    const appointment =
      await Appointment.create({

        user:
          req.userId,

        therapist:
          therapistId,

        date,

        time,

        notes:
          notes || "",

        status:
          "pending"

      });


    // -----------------------------------------------
    // Remove booked slot
    // -----------------------------------------------

    availabilityDate.times =
      availabilityDate.times.filter(
        (availableTime) =>
          availableTime !== time
      );


    // -----------------------------------------------
    // Remove date if no slots remain
    // -----------------------------------------------

    if (
      availabilityDate.times.length === 0
    ) {

      therapist.availability =
        therapist.availability.filter(
          (item) =>
            item.date !== date
        );

    }


    await therapist.save();


    // -----------------------------------------------
    // Response
    // -----------------------------------------------

    res.status(201).json({

      message:
        "Appointment booked successfully",

      appointment

    });


  } catch (error) {

    console.error(error);


    res.status(500).json({

      message:
        "Failed to book appointment",

      error:
        error.message

    });

  }

};



// =====================================================
// GET USER APPOINTMENTS
// =====================================================

const getUserAppointments = async (
  req,
  res
) => {

  try {

    const appointments =
      await Appointment.find({

        user:
          req.userId

      })
      .populate(
        "therapist",
        "-password_hash"
      )
      .sort({

        createdAt:
          -1

      });


    res.json({

      appointments

    });


  } catch (error) {

    console.error(error);


    res.status(500).json({

      message:
        "Failed to get appointments",

      error:
        error.message

    });

  }

};



// =====================================================
// GET THERAPIST APPOINTMENTS
// =====================================================

const getTherapistAppointments = async (
  req,
  res
) => {

  try {

    const appointments =
      await Appointment.find({

        therapist:
          req.therapistId

      })
      .populate(
        "user",
        "-password"
      )
      .sort({

        createdAt:
          -1

      });


    res.json({

      appointments

    });


  } catch (error) {

    console.error(error);


    res.status(500).json({

      message:
        "Failed to get appointments",

      error:
        error.message

    });

  }

};



// =====================================================
// UPDATE APPOINTMENT STATUS
// =====================================================

const updateAppointmentStatus = async (
  req,
  res
) => {

  try {

    const {
      status
    } = req.body;


    // -----------------------------------------------
    // Allowed statuses for therapist
    // -----------------------------------------------

    if (
      status !== "confirmed" &&
      status !== "completed" &&
      status !== "cancelled"
    ) {

      return res.status(400).json({

        message:
          "Invalid status. Use confirmed, completed or cancelled."

      });

    }


    // -----------------------------------------------
    // Find appointment
    // -----------------------------------------------

    const appointment =
      await Appointment.findOne({

        _id:
          req.params.id,

        therapist:
          req.therapistId

      });


    if (!appointment) {

      return res.status(404).json({

        message:
          "Appointment not found"

      });

    }


    // -----------------------------------------------
    // Cannot update cancelled appointment
    // -----------------------------------------------

    if (
      appointment.status === "cancelled"
    ) {

      return res.status(400).json({

        message:
          "Cancelled appointments cannot be updated"

      });

    }


    // -----------------------------------------------
    // Cannot update completed appointment
    // -----------------------------------------------

    if (
      appointment.status === "completed"
    ) {

      return res.status(400).json({

        message:
          "Completed appointments cannot be updated"

      });

    }


    // -----------------------------------------------
    // Status transition rules
    // -----------------------------------------------

    if (
      status === "confirmed"
    ) {

      if (
        appointment.status !== "pending"
      ) {

        return res.status(400).json({

          message:
            "Only pending appointments can be confirmed"

        });

      }

    }



    if (
      status === "completed"
    ) {

      if (
        appointment.status !== "confirmed"
      ) {

        return res.status(400).json({

          message:
            "Only confirmed appointments can be completed"

        });

      }

    }



    // -----------------------------------------------
    // Cancel appointment by therapist
    // -----------------------------------------------

    if (
      status === "cancelled"
    ) {

      if (
        appointment.status !== "pending" &&
        appointment.status !== "confirmed"
      ) {

        return res.status(400).json({

          message:
            "This appointment cannot be cancelled"

        });

      }

    }


    // -----------------------------------------------
    // Update status
    // -----------------------------------------------

    appointment.status =
      status;


    await appointment.save();



    // -----------------------------------------------
    // Restore availability when cancelled
    // -----------------------------------------------

    if (
      status === "cancelled"
    ) {

      await restoreAvailability(
        appointment
      );

    }



    res.json({

      message:
        `Appointment ${status} successfully`,

      appointment

    });


  } catch (error) {

    console.error(error);


    res.status(500).json({

      message:
        "Failed to update appointment status",

      error:
        error.message

    });

  }

};



// =====================================================
// RESTORE THERAPIST AVAILABILITY
// =====================================================

const restoreAvailability = async (
  appointment
) => {

  try {

    const therapist =
      await Therapist.findById(
        appointment.therapist
      );


    if (!therapist) {

      return;

    }


    let availabilityDate =
      therapist.availability.find(
        (item) =>
          item.date ===
          appointment.date
      );


    // -----------------------------------------------
    // Date doesn't exist
    // -----------------------------------------------

    if (!availabilityDate) {

      therapist.availability.push({

        date:
          appointment.date,

        times: [
          appointment.time
        ]

      });

    }

    // -----------------------------------------------
    // Date exists
    // -----------------------------------------------

    else {

      if (
        !availabilityDate.times.includes(
          appointment.time
        )
      ) {

        availabilityDate.times.push(
          appointment.time
        );

      }

    }


    // -----------------------------------------------
    // Sort availability
    // -----------------------------------------------

    therapist.availability.sort(
      (a, b) =>
        new Date(a.date) -
        new Date(b.date)
    );


    await therapist.save();


  } catch (error) {

    console.error(
      "Failed to restore availability:",
      error
    );

  }

};



// =====================================================
// CANCEL APPOINTMENT BY USER
// =====================================================

const cancelAppointment = async (
  req,
  res
) => {

  try {

    const appointment =
      await Appointment.findOne({

        _id:
          req.params.id,

        user:
          req.userId

      });


    if (!appointment) {

      return res.status(404).json({

        message:
          "Appointment not found"

      });

    }


    // -----------------------------------------------
    // Cannot cancel completed appointment
    // -----------------------------------------------

    if (
      appointment.status === "completed"
    ) {

      return res.status(400).json({

        message:
          "Completed appointments cannot be cancelled"

      });

    }


    // -----------------------------------------------
    // Already cancelled
    // -----------------------------------------------

    if (
      appointment.status === "cancelled"
    ) {

      return res.status(400).json({

        message:
          "Appointment is already cancelled"

      });

    }


    // -----------------------------------------------
    // Cancel
    // -----------------------------------------------

    appointment.status =
      "cancelled";


    await appointment.save();



    // -----------------------------------------------
    // Restore slot
    // -----------------------------------------------

    await restoreAvailability(
      appointment
    );



    res.json({

      message:
        "Appointment cancelled successfully",

      appointment

    });


  } catch (error) {

    console.error(error);


    res.status(500).json({

      message:
        "Failed to cancel appointment",

      error:
        error.message

    });

  }

};



// =====================================================
// EXPORT
// =====================================================

module.exports = {

  bookAppointment,

  getUserAppointments,

  getTherapistAppointments,

  updateAppointmentStatus,

  cancelAppointment

};