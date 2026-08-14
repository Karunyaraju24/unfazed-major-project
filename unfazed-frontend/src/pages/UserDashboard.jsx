import { useEffect, useState } from "react";
import API from "../api/axios";

function UserDashboard() {

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const response = await API.get(
        "/appointment/user",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setAppointments(
        response.data.appointments
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {
    fetchAppointments();
  }, []);


  const cancelAppointment = async (
    appointmentId
  ) => {

    const confirmCancel =
      window.confirm(
        "Are you sure you want to cancel this appointment?"
      );

    if (!confirmCancel) {
      return;
    }

    try {

      const token =
        localStorage.getItem("token");

      await API.put(
        `/appointment/${appointmentId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(
        "Appointment cancelled successfully"
      );

      fetchAppointments();

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to cancel appointment"
      );

    }

  };


  const getStatusStyle = (status) => {

    if (status === "confirmed") {

      return {
        background: "#dcfce7",
        color: "#166534"
      };

    }

    if (status === "cancelled") {

      return {
        background: "#fee2e2",
        color: "#991b1b"
      };

    }

    if (status === "rejected") {

      return {
        background: "#fee2e2",
        color: "#991b1b"
      };

    }

    return {
      background: "#fef3c7",
      color: "#92400e"
    };

  };


  if (loading) {

    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 20px"
        }}
      >
        <h2>Loading your appointments...</h2>
      </div>
    );

  }


  return (

    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto"
      }}
    >

      {/* HEADER */}

      <div
        style={{
          marginBottom: "35px"
        }}
      >

        <p
          style={{
            color: "#2563eb",
            fontWeight: "600"
          }}
        >
          Your appointments
        </p>

        <h1
          style={{
            fontSize: "38px",
            margin: "8px 0"
          }}
        >
          My Dashboard
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "17px"
          }}
        >
          Manage your therapy appointments
          in one place.
        </p>

      </div>


      {/* NO APPOINTMENTS */}

      {appointments.length === 0 ? (

        <div
          style={{
            background: "white",
            padding: "50px 30px",
            borderRadius: "16px",
            textAlign: "center",
            boxShadow:
              "0 4px 15px rgba(0,0,0,0.06)"
          }}
        >

          <div
            style={{
              fontSize: "50px",
              marginBottom: "15px"
            }}
          >
            📅
          </div>

          <h2>
            No appointments yet
          </h2>

          <p
            style={{
              color: "#6b7280"
            }}
          >
            Your booked appointments will
            appear here.
          </p>

        </div>

      ) : (

        <div
          style={{
            display: "grid",
            gap: "20px"
          }}
        >

          {appointments.map(
            (appointment) => (

              <div
                key={appointment._id}
                style={{
                  background: "white",
                  padding: "28px",
                  borderRadius: "16px",
                  boxShadow:
                    "0 4px 15px rgba(0,0,0,0.06)",
                  border:
                    "1px solid #eef2f7"
                }}
              >

                {/* TOP */}

                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems: "flex-start",
                    gap: "20px",
                    flexWrap: "wrap"
                  }}
                >

                  <div>

                    <p
                      style={{
                        margin: 0,
                        color: "#6b7280",
                        fontSize: "14px"
                      }}
                    >
                      Therapist
                    </p>

                    <h2
                      style={{
                        margin:
                          "5px 0 0"
                      }}
                    >
                      {appointment.therapist.name}
                    </h2>

                  </div>


                  {/* STATUS */}

                  <span
                    style={{
                      ...getStatusStyle(
                        appointment.status
                      ),
                      padding:
                        "7px 14px",
                      borderRadius:
                        "20px",
                      fontSize: "14px",
                      fontWeight: "600",
                      textTransform:
                        "capitalize"
                    }}
                  >
                    {appointment.status}
                  </span>

                </div>


                {/* DETAILS */}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(180px, 1fr))",
                    gap: "18px",
                    marginTop: "25px"
                  }}
                >

                  <div>

                    <p
                      style={{
                        margin: 0,
                        color: "#6b7280",
                        fontSize: "14px"
                      }}
                    >
                      Date
                    </p>

                    <strong>
                      {appointment.date}
                    </strong>

                  </div>


                  <div>

                    <p
                      style={{
                        margin: 0,
                        color: "#6b7280",
                        fontSize: "14px"
                      }}
                    >
                      Time
                    </p>

                    <strong>
                      {appointment.time}
                    </strong>

                  </div>

                </div>


                {/* NOTES */}

                {appointment.notes && (

                  <div
                    style={{
                      marginTop: "22px",
                      padding: "15px",
                      background: "#f8fafc",
                      borderRadius: "10px"
                    }}
                  >

                    <p
                      style={{
                        margin:
                          "0 0 6px",
                        color: "#6b7280",
                        fontSize: "14px"
                      }}
                    >
                      Notes
                    </p>

                    <p
                      style={{
                        margin: 0,
                        color: "#374151",
                        lineHeight: "1.5"
                      }}
                    >
                      {appointment.notes}
                    </p>

                  </div>

                )}


                {/* CANCEL */}

                {appointment.status !==
                  "cancelled" &&
                  appointment.status !==
                    "rejected" && (

                    <button
                      onClick={() =>
                        cancelAppointment(
                          appointment._id
                        )
                      }
                      style={{
                        marginTop: "22px",
                        padding:
                          "10px 18px",
                        background: "white",
                        color: "#dc2626",
                        border:
                          "1px solid #dc2626",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "600"
                      }}
                    >
                      Cancel Appointment
                    </button>

                  )}

              </div>

            )
          )}

        </div>

      )}

    </div>

  );

}

export default UserDashboard;