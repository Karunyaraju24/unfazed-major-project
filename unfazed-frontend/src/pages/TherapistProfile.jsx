import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";


function TherapistProfile() {

  const { slug } = useParams();

  const navigate = useNavigate();


  const [therapist, setTherapist] =
    useState(null);

  const [loading, setLoading] =
    useState(true);


  const [error, setError] =
    useState("");



  // GET THERAPIST PROFILE

  const fetchTherapist = async () => {

    try {

      const response =
        await API.get(
          `/therapist/profile/${slug}`
        );


      setTherapist(
        response.data.therapist
      );


    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.message ||
        "Therapist not found"
      );


    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchTherapist();

  }, [slug]);





  if(loading){

    return (

      <h2
        style={{
          color:"#f8fafc",
          textAlign:"center"
        }}
      >
        Loading therapist...
      </h2>

    );

  }



  if(error){

    return (

      <div
        style={{
          textAlign:"center",
          color:"#f8fafc"
        }}
      >

        <h2>
          {error}
        </h2>


        <button
          onClick={() =>
            navigate("/therapists")
          }
        >
          Back to Therapists
        </button>


      </div>

    );

  }




  return (

    <div
      style={{
        background:"#1e293b",
        padding:"35px",
        borderRadius:"16px",
        border:"1px solid #334155"
      }}
    >


      <h1
        style={{
          color:"#f8fafc"
        }}
      >
        {therapist.name}
      </h1>



      <p
        style={{
          color:"#94a3b8",
          lineHeight:"1.6"
        }}
      >
        {therapist.bio}
      </p>



      <h3
        style={{
          color:"#60a5fa"
        }}
      >
        Specializations
      </h3>


      <p
        style={{
          color:"#cbd5e1"
        }}
      >

        {
          therapist.specializations?.join(", ")
        }

      </p>




      <h3
        style={{
          color:"#60a5fa"
        }}
      >
        Languages
      </h3>


      <p
        style={{
          color:"#cbd5e1"
        }}
      >

        {
          therapist.languages?.join(", ")
        }

      </p>




      <h3
        style={{
          color:"#60a5fa"
        }}
      >
        Available Slots
      </h3>



      {
        therapist.availability &&
        therapist.availability.length > 0 ?


        therapist.availability.map(
          (item)=>(

            <div
              key={item.date}
              style={{
                background:"#0f172a",
                padding:"15px",
                borderRadius:"10px",
                marginBottom:"15px"
              }}
            >

              <h4
                style={{
                  color:"#f8fafc"
                }}
              >
                📅 {item.date}
              </h4>


              {
                item.times.map(
                  (time)=>(

                    <button

                      key={time}

                      onClick={() =>
                        navigate(
                          `/book/${therapist._id}`,
                          {
                            state:{
                              date:item.date,
                              time
                            }
                          }
                        )
                      }

                      style={{
                        marginRight:"10px",
                        marginTop:"10px",
                        padding:"10px 18px",
                        background:"#2563eb",
                        color:"white",
                        border:"none",
                        borderRadius:"8px",
                        cursor:"pointer"
                      }}

                    >

                      🕐 {time}

                    </button>

                  )
                )

              }


            </div>

          )


        )


        :


        <p
          style={{
            color:"#94a3b8"
          }}
        >
          No availability added yet.
        </p>


      }



    </div>

  );

}


export default TherapistProfile;