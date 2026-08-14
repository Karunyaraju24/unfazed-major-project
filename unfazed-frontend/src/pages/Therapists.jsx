import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Therapists() {

  const [therapists, setTherapists] = useState([]);
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [language, setLanguage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchTherapists = async () => {

      try {

        const response = await API.get(
          "/therapist"
        );

        setTherapists(
          response.data.therapists
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

    fetchTherapists();

  }, []);


  const filteredTherapists =
    therapists.filter((therapist) => {

      const matchesSearch =
        therapist.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesSpecialization =
        specialization === "" ||
        therapist.specializations.some(
          (item) =>
            item
              .toLowerCase()
              .includes(
                specialization.toLowerCase()
              )
        );

      const matchesLanguage =
        language === "" ||
        therapist.languages.some(
          (item) =>
            item
              .toLowerCase()
              .includes(
                language.toLowerCase()
              )
        );

      return (
        matchesSearch &&
        matchesSpecialization &&
        matchesLanguage
      );

    });


  if (loading) {

    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 20px"
        }}
      >
        <h2>Finding therapists...</h2>
      </div>
    );

  }


  return (

    <div>

      {/* HEADER */}

      <div
        style={{
          textAlign: "center",
          marginBottom: "40px"
        }}
      >

        <p
          style={{
            color: "#2563eb",
            fontWeight: "600",
            fontSize: "16px"
          }}
        >
          Find the right support
        </p>

        <h1
          style={{
            fontSize: "42px",
            margin: "10px 0"
          }}
        >
          Find a Therapist
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "18px"
          }}
        >
          Connect with qualified professionals
          who understand your needs.
        </p>

      </div>


      {/* SEARCH / FILTERS */}

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.06)",
          marginBottom: "30px",
          display: "flex",
          gap: "12px",
          flexWrap: "wrap"
        }}
      >

        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={{
            flex: "1 1 250px",
            margin: 0
          }}
        />

        <input
          type="text"
          placeholder="Specialization..."
          value={specialization}
          onChange={(e) =>
            setSpecialization(e.target.value)
          }
          style={{
            flex: "1 1 200px",
            margin: 0
          }}
        />

        <input
          type="text"
          placeholder="Language..."
          value={language}
          onChange={(e) =>
            setLanguage(e.target.value)
          }
          style={{
            flex: "1 1 180px",
            margin: 0
          }}
        />

      </div>


      {/* RESULTS */}

      {filteredTherapists.length === 0 ? (

        <div
          style={{
            textAlign: "center",
            background: "white",
            padding: "50px",
            borderRadius: "12px"
          }}
        >

          <h2>
            No therapists found
          </h2>

          <p>
            Try changing your search or filters.
          </p>

        </div>

      ) : (

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px"
          }}
        >

          {filteredTherapists.map(
            (therapist) => (

              <div
                key={therapist._id}
                style={{
                  background: "white",
                  borderRadius: "14px",
                  padding: "28px",
                  boxShadow:
                    "0 4px 15px rgba(0,0,0,0.07)",
                  border:
                    "1px solid #eef2f7"
                }}
              >

                {/* AVATAR */}

                <div
                  style={{
                    width: "65px",
                    height: "65px",
                    borderRadius: "50%",
                    background: "#dbeafe",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "25px",
                    fontWeight: "700",
                    color: "#2563eb",
                    marginBottom: "18px"
                  }}
                >
                  {therapist.name
                    .charAt(0)
                    .toUpperCase()}
                </div>


                <h2
                  style={{
                    marginBottom: "8px"
                  }}
                >
                  {therapist.name}
                </h2>


                <p
                  style={{
                    color: "#6b7280",
                    lineHeight: "1.6",
                    minHeight: "75px"
                  }}
                >
                  {therapist.bio}
                </p>


                {/* SPECIALIZATIONS */}

                <div
                  style={{
                    marginTop: "15px"
                  }}
                >

                  <strong>
                    Specializations
                  </strong>

                  <div
                    style={{
                      display: "flex",
                      gap: "6px",
                      flexWrap: "wrap",
                      marginTop: "8px"
                    }}
                  >

                    {therapist.specializations.map(
                      (item) => (

                        <span
                          key={item}
                          style={{
                            background: "#eff6ff",
                            color: "#2563eb",
                            padding:
                              "5px 10px",
                            borderRadius: "20px",
                            fontSize: "13px"
                          }}
                        >
                          {item}
                        </span>

                      )
                    )}

                  </div>

                </div>


                {/* LANGUAGES */}

                <p
                  style={{
                    marginTop: "15px",
                    color: "#555"
                  }}
                >

                  <strong>
                    Languages:
                  </strong>{" "}

                  {therapist.languages.join(
                    ", "
                  )}

                </p>


                {/* BUTTON */}

                <Link
                  to={`/therapist/${therapist.slug}`}
                  style={{
                    display: "block",
                    textAlign: "center",
                    marginTop: "20px",
                    padding: "12px",
                    background: "#2563eb",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "8px",
                    fontWeight: "600"
                  }}
                >
                  View Profile
                </Link>

              </div>

            )
          )}

        </div>

      )}

    </div>

  );

}

export default Therapists;