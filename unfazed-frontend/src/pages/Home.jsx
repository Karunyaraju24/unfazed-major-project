import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (

    <div
      style={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center"
      }}
    >

      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "70px",
          alignItems: "center"
        }}
      >

        {/* LEFT SIDE */}

        <div>

          <p
            style={{
              color: "#3b82f6",
              fontSize: "20px",
              fontWeight: "600",
              marginBottom: "20px"
            }}
          >
            Welcome to Unfazed
          </p>


          <h1
            style={{
              fontSize: "62px",
              lineHeight: "1.05",
              marginBottom: "25px",
              color: "#f8fafc"
            }}
          >
            Your mental
            <br />
            health
            <br />
            matters.
          </h1>


          <p
            style={{
              fontSize: "20px",
              lineHeight: "1.7",
              color: "#cbd5e1",
              maxWidth: "600px",
              marginBottom: "35px"
            }}
          >
            Connect with qualified therapists, book
            appointments, and take the next step toward
            better mental well-being.
          </p>


          <div
            style={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap"
            }}
          >

            <button
              onClick={() => navigate("/therapists")}
              style={{
                padding: "15px 26px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "9px",
                fontSize: "17px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Find a Therapist
            </button>


            <button
              onClick={() => navigate("/login")}
              style={{
                padding: "15px 30px",
                background: "#ffffff",
                color: "#2563eb",
                border: "2px solid #2563eb",
                borderRadius: "9px",
                fontSize: "17px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Login
            </button>

          </div>

        </div>


        {/* RIGHT SIDE */}

        <div
          style={{
            background: "#dbeafe",
            borderRadius: "22px",
            minHeight: "390px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "50px",
            textAlign: "center",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.15)"
          }}
        >

          {/* Brain icon */}

          <div
            style={{
              fontSize: "80px",
              marginBottom: "20px"
            }}
          >
            🧠
          </div>


          {/* THIS TEXT IS BLACK */}

          <h2
            style={{
              color: "black",
              fontSize: "32px",
              marginBottom: "18px"
            }}
          >
            A safe space to talk
          </h2>


          {/* THIS TEXT IS ALSO BLACK */}

          <p
            style={{
              color: "black",
              fontSize: "18px",
              lineHeight: "1.6",
              maxWidth: "520px",
              margin: 0
            }}
          >
            Find the right therapist for your needs
            and manage your appointments in one place.
          </p>

        </div>

      </div>

    </div>

  );
}

export default Home;