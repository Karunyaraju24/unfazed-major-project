import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const userToken = localStorage.getItem("token");
  const therapistToken = localStorage.getItem("therapistToken");

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("therapistToken");

    navigate("/");

  };

  return (

    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 50px",
        background: "#111827",
        borderBottom: "1px solid #334155",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}
    >

      {/* LOGO */}

      <Link
        to="/"
        style={{
          textDecoration: "none",
          fontSize: "26px",
          fontWeight: "700",
          color: "#60a5fa"
        }}
      >
        Unfazed
      </Link>


      {/* NAVIGATION */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "30px"
        }}
      >

        <Link
          to="/therapists"
          style={{
            textDecoration: "none",
            color: "#e2e8f0",
            fontSize: "16px",
            fontWeight: "500"
          }}
        >
          Therapists
        </Link>


        {/* USER LOGGED IN */}

        {userToken && !therapistToken && (

          <>
            <Link
              to="/dashboard"
              style={{
                textDecoration: "none",
                color: "#e2e8f0",
                fontSize: "16px",
                fontWeight: "500"
              }}
            >
              My Dashboard
            </Link>

            <button
              onClick={handleLogout}
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "11px 18px",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </>

        )}


        {/* THERAPIST LOGGED IN */}

        {therapistToken && (

          <>
            <Link
              to="/therapist-dashboard"
              style={{
                textDecoration: "none",
                color: "#e2e8f0",
                fontSize: "16px",
                fontWeight: "500"
              }}
            >
              Therapist Dashboard
            </Link>

            <button
              onClick={handleLogout}
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "11px 18px",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </>

        )}


        {/* NOT LOGGED IN */}

        {!userToken && !therapistToken && (

          <>
            <Link
              to="/login"
              style={{
                textDecoration: "none",
                color: "#e2e8f0",
                fontSize: "16px",
                fontWeight: "500"
              }}
            >
              Login
            </Link>

            <Link
              to="/therapist-login"
              style={{
                textDecoration: "none",
                color: "#60a5fa",
                fontSize: "16px",
                fontWeight: "600"
              }}
            >
              Therapist Login
            </Link>
          </>

        )}

      </div>

    </nav>

  );

}

export default Navbar;