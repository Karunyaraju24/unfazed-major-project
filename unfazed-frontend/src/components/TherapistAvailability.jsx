import { useEffect, useState } from "react";
import API from "../api/axios";

function TherapistAvailability() {

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [availability, setAvailability] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);


  const today = new Date()
    .toISOString()
    .split("T")[0];


  // GET AVAILABILITY
  const fetchAvailability = async () => {

    try {

      const token =
        localStorage.getItem("therapistToken");


      const response =
        await API.get(
          "/therapist/availability",
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );


      console.log(
        "Availability from backend:",
        response.data.availability
      );


      setAvailability(
        response.data.availability || []
      );


    } catch(error) {

      console.log(
        "Failed to load availability:",
        error
      );


    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchAvailability();

  }, []);



  // ADD SLOT

  const handleAddAvailability = async (e) => {

    e.preventDefault();


    if(!date || !time){

      alert(
        "Please select date and time"
      );

      return;

    }


    try {

      setSaving(true);


      const token =
        localStorage.getItem(
          "therapistToken"
        );


      await API.post(

        "/therapist/availability",

        {
          date,
          times:[
            time
          ]
        },

        {
          headers:{
            Authorization:
              `Bearer ${token}`
          }
        }

      );


      alert(
        "Availability added successfully"
      );


      setDate("");
      setTime("");


      await fetchAvailability();


    } catch(error){

      console.log(error);


      alert(

        error.response?.data?.message ||

        "Failed to add availability"

      );


    } finally {

      setSaving(false);

    }

  };



  // REMOVE SLOT

  const handleRemoveAvailability = async (
    date,
    time
  ) => {


    const confirmRemove =
      window.confirm(
        `Remove ${time} on ${date}?`
      );


    if(!confirmRemove)
      return;


    try {

      const token =
        localStorage.getItem(
          "therapistToken"
        );


      await API.delete(

        "/therapist/availability",

        {

          headers:{
            Authorization:
              `Bearer ${token}`
          },


          data:{
            date,
            time
          }

        }

      );


      alert(
        "Availability removed successfully"
      );


      await fetchAvailability();


    } catch(error){


      alert(

        error.response?.data?.message ||

        "Failed to remove availability"

      );

    }


  };



  return (

    <div
      style={{
        background:"#1e293b",
        padding:"30px",
        borderRadius:"16px",
        border:"1px solid #334155",
        marginBottom:"30px"
      }}
    >


      <h2
        style={{
          color:"#f8fafc"
        }}
      >
        Manage Availability
      </h2>


      <p
        style={{
          color:"#94a3b8"
        }}
      >
        Add the dates and times when you are available.
      </p>



      <form
        onSubmit={handleAddAvailability}
        style={{
          display:"grid",
          gridTemplateColumns:
          "1fr 1fr auto",
          gap:"12px",
          alignItems:"end"
        }}
      >


        <div>

          <label
            style={{
              color:"#f8fafc"
            }}
          >
            Date
          </label>


          <input

            type="date"

            value={date}

            min={today}

            onChange={
              e=>setDate(e.target.value)
            }

            required

          />

        </div>



        <div>

          <label
            style={{
              color:"#f8fafc"
            }}
          >
            Available Time
          </label>


          <input

            type="time"

            value={time}

            onChange={
              e=>setTime(e.target.value)
            }

            required

          />

        </div>



        <button
          type="submit"
          disabled={saving}
        >

          {
            saving
            ?
            "Adding..."
            :
            "Add Slot"
          }

        </button>


      </form>



      <h3
        style={{
          color:"#f8fafc",
          marginTop:"30px"
        }}
      >
        Current Availability
      </h3>



      {
        loading ?

        <p>
          Loading...
        </p>

        :

        availability.length === 0 ?

        <p
          style={{
            color:"#94a3b8"
          }}
        >
          No availability added yet.
        </p>


        :


        availability.map(
          (item)=>(

          <div
            key={item.date}
            style={{
              background:"#0f172a",
              padding:"15px",
              marginTop:"10px",
              borderRadius:"10px"
            }}
          >

            <h4
              style={{
                color:"#fff"
              }}
            >
              📅 {item.date}
            </h4>


            {
              item.times.map(
                (itemTime)=>(

                <div
                  key={itemTime}
                >

                  <span
                    style={{
                      color:"#cbd5e1"
                    }}
                  >
                    🕐 {itemTime}
                  </span>


                  <button

                    onClick={()=>
                      handleRemoveAvailability(
                        item.date,
                        itemTime
                      )
                    }

                  >
                    Remove

                  </button>


                </div>

              ))

            }


          </div>

        ))

      }


    </div>

  );

}


export default TherapistAvailability;