import { useEffect, useState } from "react";
import API from "../api/axios";

import TherapistProfileEditor from "../components/TherapistProfileEditor";
import TherapistAvailability from "../components/TherapistAvailability";


function TherapistDashboard() {


  const [appointments, setAppointments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);



  // ============================
  // FETCH APPOINTMENTS
  // ============================

  const fetchAppointments = async () => {

    try {

      const token =
        localStorage.getItem(
          "therapistToken"
        );


      const response =
        await API.get(
          "/appointment/therapist",
          {
            headers:{
              Authorization:
                `Bearer ${token}`
            }
          }
        );


      setAppointments(
        response.data.appointments || []
      );


    } catch(error){

      console.log(
        "Failed to fetch appointments:",
        error
      );


    } finally {

      setLoading(false);

    }

  };




  useEffect(()=>{

    fetchAppointments();

  },[]);






  // ============================
  // UPDATE STATUS
  // ============================

  const updateStatus = async (
    appointmentId,
    status
  ) => {


    try {


      const token =
        localStorage.getItem(
          "therapistToken"
        );



      await API.put(

        `/appointment/${appointmentId}/status`,

        {
          status
        },

        {
          headers:{
            Authorization:
              `Bearer ${token}`
          }
        }

      );



      alert(
        `Appointment ${status} successfully`
      );


      fetchAppointments();



    } catch(error){


      alert(

        error.response?.data?.message ||

        "Failed to update appointment"

      );


    }

  };







  // ============================
  // STATUS STYLE
  // ============================

  const getStatusStyle = (status)=>{


    switch(status){


      case "confirmed":

        return {

          background:"#14532d",
          color:"#86efac"

        };



      case "completed":

        return {

          background:"#1e3a8a",
          color:"#93c5fd"

        };



      case "cancelled":

      case "rejected":

        return {

          background:"#7f1d1d",
          color:"#fca5a5"

        };



      default:

        return {

          background:"#713f12",
          color:"#fde68a"

        };


    }


  };





  if(loading){


    return (

      <div
        style={{
          textAlign:"center",
          padding:"80px 20px"
        }}
      >

        <h2
          style={{
            color:"#f8fafc"
          }}
        >
          Loading appointments...
        </h2>


      </div>

    );

  }





  return (

    <div
      style={{
        maxWidth:"1000px",
        margin:"40px auto"
      }}
    >



      <div
        style={{
          marginBottom:"35px"
        }}
      >


        <p
          style={{
            color:"#60a5fa",
            fontWeight:"600"
          }}
        >
          Therapist Portal
        </p>



        <h1
          style={{
            color:"#f8fafc",
            fontSize:"38px"
          }}
        >
          Therapist Dashboard
        </h1>



        <p
          style={{
            color:"#94a3b8"
          }}
        >
          Manage your profile, availability,
          and patient appointments.
        </p>


      </div>



      <TherapistProfileEditor />


      <TherapistAvailability />
      {/* ============================
          STATISTICS
      ============================ */}


      <div
        style={{
          display:"grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(180px,1fr))",
          gap:"16px",
          marginBottom:"30px"
        }}
      >


        <div
          style={{
            background:"#1e293b",
            padding:"22px",
            borderRadius:"14px",
            border:"1px solid #334155"
          }}
        >

          <p
            style={{
              color:"#94a3b8",
              margin:0
            }}
          >
            Total
          </p>


          <h2
            style={{
              color:"#f8fafc"
            }}
          >
            {appointments.length}
          </h2>


        </div>




        <div
          style={{
            background:"#1e293b",
            padding:"22px",
            borderRadius:"14px",
            border:"1px solid #334155"
          }}
        >

          <p
            style={{
              color:"#94a3b8",
              margin:0
            }}
          >
            Pending
          </p>


          <h2
            style={{
              color:"#f8fafc"
            }}
          >

            {
              appointments.filter(
                item =>
                  item.status==="pending"
              ).length
            }

          </h2>


        </div>




        <div
          style={{
            background:"#1e293b",
            padding:"22px",
            borderRadius:"14px",
            border:"1px solid #334155"
          }}
        >

          <p
            style={{
              color:"#94a3b8",
              margin:0
            }}
          >
            Confirmed
          </p>


          <h2
            style={{
              color:"#f8fafc"
            }}
          >

            {
              appointments.filter(
                item =>
                  item.status==="confirmed"
              ).length
            }

          </h2>


        </div>





        <div
          style={{
            background:"#1e293b",
            padding:"22px",
            borderRadius:"14px",
            border:"1px solid #334155"
          }}
        >

          <p
            style={{
              color:"#94a3b8",
              margin:0
            }}
          >
            Completed
          </p>


          <h2
            style={{
              color:"#f8fafc"
            }}
          >

            {
              appointments.filter(
                item =>
                  item.status==="completed"
              ).length
            }

          </h2>


        </div>


      </div>






      {/* ============================
          APPOINTMENTS
      ============================ */}



      <h2
        style={{
          color:"#f8fafc",
          marginBottom:"20px"
        }}
      >
        Patient Appointments
      </h2>




      {
        appointments.length===0 ?


        (

          <div
            style={{
              background:"#1e293b",
              padding:"50px",
              borderRadius:"16px",
              textAlign:"center"
            }}
          >

            <h2
              style={{
                color:"#f8fafc"
              }}
            >
              No appointments yet
            </h2>


            <p
              style={{
                color:"#94a3b8"
              }}
            >
              Patient requests will appear here.
            </p>


          </div>

        )


        :


        (

        <div
          style={{
            display:"grid",
            gap:"20px"
          }}
        >


        {
          appointments.map(
            appointment => (


              <div
                key={appointment._id}
                style={{
                  background:"#1e293b",
                  padding:"28px",
                  borderRadius:"16px",
                  border:"1px solid #334155"
                }}
              >


                <div
                  style={{
                    display:"flex",
                    justifyContent:"space-between",
                    flexWrap:"wrap"
                  }}
                >


                  <div>

                    <h2
                      style={{
                        color:"#f8fafc"
                      }}
                    >
                      {
                        appointment.user?.name ||
                        "Patient"
                      }
                    </h2>


                    <p
                      style={{
                        color:"#94a3b8"
                      }}
                    >
                      {
                        appointment.user?.email ||
                        "No email"
                      }
                    </p>


                  </div>





                  <span
                    style={{
                      ...getStatusStyle(
                        appointment.status
                      ),
                      padding:"8px 15px",
                      borderRadius:"20px",
                      height:"fit-content",
                      textTransform:"capitalize"
                    }}
                  >
                    {
                      appointment.status
                    }
                  </span>



                </div>





                <div
                  style={{
                    marginTop:"20px",
                    color:"#cbd5e1"
                  }}
                >

                  <p>
                    📅 Date:
                    {" "}
                    {appointment.date}
                  </p>


                  <p>
                    🕐 Time:
                    {" "}
                    {appointment.time}
                  </p>


                </div>      
                {/* NOTES */}

                {
                  appointment.notes && (

                    <div
                      style={{
                        marginTop:"20px",
                        padding:"15px",
                        background:"#0f172a",
                        borderRadius:"10px"
                      }}
                    >

                      <p
                        style={{
                          color:"#94a3b8",
                          margin:"0 0 8px"
                        }}
                      >
                        Patient Notes
                      </p>


                      <p
                        style={{
                          color:"#cbd5e1",
                          margin:0
                        }}
                      >
                        {
                          appointment.notes
                        }
                      </p>


                    </div>

                  )
                }





                {/* ACTION BUTTONS */}


                <div
                  style={{
                    display:"flex",
                    gap:"12px",
                    marginTop:"25px",
                    flexWrap:"wrap"
                  }}
                >



                  {/* PENDING */}

                  {
                    appointment.status==="pending" && (

                      <>


                        <button

                          onClick={() =>
                            updateStatus(
                              appointment._id,
                              "confirmed"
                            )
                          }

                          style={{
                            padding:"10px 20px",
                            background:"#16a34a",
                            color:"white",
                            border:"none",
                            borderRadius:"8px",
                            cursor:"pointer",
                            fontWeight:"600"
                          }}

                        >
                          Confirm
                        </button>




                        <button

                          onClick={() =>
                            updateStatus(
                              appointment._id,
                              "cancelled"
                            )
                          }


                          style={{
                            padding:"10px 20px",
                            background:"#7f1d1d",
                            color:"#fecaca",
                            border:"none",
                            borderRadius:"8px",
                            cursor:"pointer",
                            fontWeight:"600"
                          }}

                        >
                          Cancel
                        </button>


                      </>

                    )
                  }






                  {/* CONFIRMED */}

                  {
                    appointment.status==="confirmed" && (

                      <button

                        onClick={() =>
                          updateStatus(
                            appointment._id,
                            "completed"
                          )
                        }


                        style={{
                          padding:"10px 20px",
                          background:"#2563eb",
                          color:"white",
                          border:"none",
                          borderRadius:"8px",
                          cursor:"pointer",
                          fontWeight:"600"
                        }}

                      >
                        Mark Completed

                      </button>

                    )
                  }







                  {/* COMPLETED */}

                  {
                    appointment.status==="completed" && (

                      <span
                        style={{
                          color:"#93c5fd",
                          fontWeight:"600"
                        }}
                      >
                        Session Completed ✅
                      </span>

                    )
                  }






                  {/* CANCELLED */}

                  {
                    appointment.status==="cancelled" && (

                      <span
                        style={{
                          color:"#fca5a5",
                          fontWeight:"600"
                        }}
                      >
                        Appointment Cancelled ❌
                      </span>

                    )
                  }





                </div>



              </div>


            )

          )

        }


        </div>

        )

      }


    </div>


  );

}


export default TherapistDashboard;