import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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
        "/user/register",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Registration successful");

      navigate("/therapists");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Registration failed"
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
          background: "white",
          padding: "35px",
          borderRadius: "16px",
          boxShadow:
            "0 5px 20px rgba(0,0,0,0.08)",
          border: "1px solid #eef2f7"
        }}
      >

        <div
          style={{
            textAlign: "center",
            marginBottom: "30px"
          }}
        >

          <p
            style={{
              color: "#2563eb",
              fontWeight: "600",
              marginBottom: "8px"
            }}
          >
            Get started with Unfazed
          </p>

          <h1
            style={{
              margin: 0,
              fontSize: "32px"
            }}
          >
            Create Account
          </h1>

          <p
            style={{
              color: "#6b7280",
              marginTop: "10px"
            }}
          >
            Create your account to connect with
            qualified therapists.
          </p>

        </div>


        <form onSubmit={handleSubmit}>

          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "8px"
            }}
          >
            Full Name
          </label>

          <input
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "20px"
            }}
          />


          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "8px"
            }}
          >
            Email
          </label>

          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "20px"
            }}
          />


          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "8px"
            }}
          >
            Password
          </label>

          <input
            name="password"
            type="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={6}
            style={{
              width: "100%",
              boxSizing: "border-box",
              marginBottom: "25px"
            }}
          />


          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              background: loading
                ? "#93c5fd"
                : "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "9px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: loading
                ? "not-allowed"
                : "pointer"
            }}
          >
            {loading
              ? "Creating account..."
              : "Create Account"}
          </button>

        </form>


        <div
          style={{
            textAlign: "center",
            marginTop: "25px"
          }}
        >

          <p
            style={{
              color: "#6b7280"
            }}
          >
            Already have an account?
          </p>

          <button
            onClick={() => navigate("/login")}
            style={{
              background: "none",
              border: "none",
              color: "#2563eb",
              fontWeight: "600",
              cursor: "pointer",
              fontSize: "15px"
            }}
          >
            Login
          </button>

        </div>

      </div>

    </div>

  );

}

export default Register;