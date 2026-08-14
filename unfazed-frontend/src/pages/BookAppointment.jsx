import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
  useLocation
} from "react-router-dom";

import API from "../api/axios";


function BookAppointment() {


  const { therapistId } = useParams();

  const navigate = useNavigate();

  const location = useLocation();



  const [availability, setAvailability] =
    useState([]);



  const [selectedDate, setSelectedDate] =
    useState(
      location.state?.date || ""
    );


  const [selectedTime, setSelectedTime] =
    useState(
      location.state?.time || ""
    );


  const [notes, setNotes] =
    useState("");



  const [loading, setLoading] =
    useState(true);


  const [booking, setBooking] =
    useState(false);



  const today =
    new Date()
      .toISOString()
      .split("T")[0];





  // GET PUBLIC AVAILABILITY

  const fetchAvailability = async () => {

    try {


      const response =
        await API.get(
          `/therapist/availability/${therapistId}`
        );


      console.log(
        "Therapist availability:",
        response.data.availability
      );



      setAvailability(
        response.data.availability || []
      );



    } catch(error){


      console.log(error);


      alert(
        error.response?.data?.message ||
        "Failed to load availability"
      );


    } finally {

      setLoading(false);

    }

  };





  useEffect(()=>{


    fetchAvailability();


  },[therapistId]);







  const selectedDateData =
    availability.find(
      item =>
        item.date === selectedDate
    );



  const availableTimes =
    selectedDateData?.times || [];






  const handleDateChange = (e)=>{


    setSelectedDate(
      e.target.value
    );


    setSelectedTime("");

  };








  // BOOK APPOINTMENT

  const handleSubmit = async(e)=>{


    e.preventDefault();



    if(!selectedDate){

      alert(
        "Please select a date"
      );

      return;

    }



    if(!selectedTime){


      alert(
        "Please select a time"
      );

      return;

    }



    try{


      setBooking(true);



      const token =
        localStorage.getItem(
          "token"
        );



      if(!token){


        alert(
          "Please login first"
        );


        navigate("/login");

        return;

      }





      await API.post(

        "/appointment/book",

        {

          therapistId,

          date:selectedDate,

          time:selectedTime,

          notes

        },


        {

          headers:{

            Authorization:
              `Bearer ${token}`

          }

        }

      );





      alert(
        "Appointment booked successfully"
      );



      navigate(
        "/dashboard"
      );





    }catch(error){



      alert(

        error.response?.data?.message ||

        "Failed to book appointment"

      );



      fetchAvailability();




    }finally{


      setBooking(false);


    }


  };







  if(loading){


    return (

      <h2
        style={{
          color:"#f8fafc",
          textAlign:"center"
        }}
      >
        Loading availability...
      </h2>

    );

  }







  return (

    <div
      style={{
        maxWidth:"650px",
        margin:"50px auto"
      }}
    >



      <div
        style={{
          textAlign:"center",
          marginBottom:"30px"
        }}
      >


        <p
          style={{
            color:"#60a5fa"
          }}
        >
          Schedule a session
        </p>


        <h1
          style={{
            color:"#f8fafc"
          }}
        >
          Book an Appointment
        </h1>


      </div>





      <div
        style={{
          background:"#1e293b",
          padding:"35px",
          borderRadius:"16px"
        }}
      >



      <form
        onSubmit={handleSubmit}
      >




        <label
          style={{
            color:"#f8fafc"
          }}
        >
          Choose Date
        </label>




        <select

          value={selectedDate}

          onChange={handleDateChange}

          style={{
            width:"100%",
            padding:"12px",
            marginTop:"10px"
          }}

        >


          <option value="">
            Select a date
          </option>



          {
            availability.map(
              item=>(

                <option
                  key={item.date}
                  value={item.date}
                >

                  {item.date}

                </option>

              )
            )
          }


        </select>





        {
          selectedDate && (

            <div
              style={{
                marginTop:"25px"
              }}
            >

              <h3
                style={{
                  color:"#f8fafc"
                }}
              >
                Choose Time
              </h3>




              {
                availableTimes.map(
                  time=>(

                    <button

                      type="button"

                      key={time}

                      onClick={()=>
                        setSelectedTime(time)
                      }


                      style={{

                        padding:"10px 15px",

                        margin:"5px",

                        background:
                        selectedTime===time
                        ?
                        "#2563eb"
                        :
                        "#0f172a",

                        color:"white",

                        borderRadius:"8px"

                      }}

                    >

                      🕐 {time}

                    </button>


                  )
                )
              }


            </div>

          )
        }






        {
          selectedTime && (

            <p
              style={{
                color:"#60a5fa",
                marginTop:"20px"
              }}
            >

              Selected:
              {" "}
              {selectedDate}
              {" "}
              {selectedTime}

            </p>

          )
        }





        <textarea

          placeholder="Notes"

          value={notes}

          onChange={
            e=>setNotes(e.target.value)
          }

          style={{
            width:"100%",
            marginTop:"20px",
            padding:"12px"
          }}

        />







        <button

          type="submit"

          disabled={booking}

          style={{

            width:"100%",

            marginTop:"20px",

            padding:"14px",

            background:
            booking
            ?
            "#475569"
            :
            "#2563eb",

            color:"white",

            border:"none",

            borderRadius:"8px"

          }}

        >

          {
            booking
            ?
            "Booking..."
            :
            "Confirm Booking"
          }


        </button>





      </form>


      </div>


    </div>

  );


}


export default BookAppointment;