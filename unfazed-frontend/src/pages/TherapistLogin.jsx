import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function TherapistLogin() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await API.post(
        "/therapist/login",
        formData
      );


      localStorage.setItem(
        "therapistToken",
        response.data.token
      );


      // Remove user token if it exists
      localStorage.removeItem("token");


      alert(
        "Therapist login successful"
      );


      navigate(
        "/therapist-dashboard"
      );


    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Therapist login failed"
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >

      <div
        style={{
          width: "100%",
          maxWidth: "430px",
          background: "#1e293b",
          padding: "35px",
          borderRadius: "16px",
          boxShadow:
            "0 5px 20px rgba(0,0,0,0.25)",
          border:
            "1px solid #334155"
        }}
      >

        {/* HEADER */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "30px"
          }}
        >

          <p
            style={{
              color: "#60a5fa",
              fontWeight: "600",
              marginBottom: "8px"
            }}
          >
            Therapist Portal
          </p>


          <h1
            style={{
              margin: 0,
              fontSize: "32px",
              color: "#f8fafc"
            }}
          >
            Therapist Login
          </h1>


          <p
            style={{
              color: "#94a3b8",
              marginTop: "10px",
              lineHeight: "1.5"
            }}
          >
            Sign in to manage your appointments
            and patients.
          </p>

        </div>


        {/* FORM */}

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}

          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "8px",
              color: "#f8fafc"
            }}
          >
            Email
          </label>


          <input
            name="email"
            type="email"
            placeholder="Enter your therapist email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "20px"
            }}
          />


          {/* PASSWORD */}

          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "8px",
              color: "#f8fafc"
            }}
          >
            Password
          </label>


          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "25px"
            }}
          />


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              background:
                loading
                  ? "#475569"
                  : "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "9px",
              fontSize: "16px",
              fontWeight: "600",
              cursor:
                loading
                  ? "not-allowed"
                  : "pointer"
            }}
          >
            {loading
              ? "Signing in..."
              : "Login"}
          </button>

        </form>


        {/* THERAPIST REGISTER */}

        <div
          style={{
            textAlign: "center",
            marginTop: "25px",
            paddingTop: "20px",
            borderTop:
              "1px solid #334155"
          }}
        >

          <p
            style={{
              color: "#94a3b8",
              marginBottom: "8px"
            }}
          >
            Don't have a therapist account?
          </p>


          <button
            onClick={() =>
              navigate(
                "/therapist-register"
              )
            }
            style={{
              background: "none",
              border: "none",
              color: "#60a5fa",
              fontWeight: "600",
              cursor: "pointer",
              fontSize: "15px"
            }}
          >
            Create Therapist Account
          </button>

        </div>


        {/* USER LOGIN */}

        <div
          style={{
            textAlign: "center",
            marginTop: "18px"
          }}
        >

          <p
            style={{
              color: "#94a3b8",
              marginBottom: "8px"
            }}
          >
            Are you a user?
          </p>


          <button
            onClick={() =>
              navigate("/login")
            }
            style={{
              background: "none",
              border: "none",
              color: "#60a5fa",
              fontWeight: "600",
              cursor: "pointer",
              fontSize: "15px"
            }}
          >
            User Login
          </button>

        </div>

      </div>

    </div>

  );

}

export default TherapistLogin;