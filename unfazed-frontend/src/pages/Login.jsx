import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Login() {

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
        "/user/login",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Login successful");

      navigate("/therapists");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login failed"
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
            Welcome back
          </p>

          <h1
            style={{
              margin: 0,
              fontSize: "32px"
            }}
          >
            User Login
          </h1>

          <p
            style={{
              color: "#6b7280",
              marginTop: "10px"
            }}
          >
            Sign in to manage your appointments.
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
              ? "Signing in..."
              : "Login"}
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
            Don't have an account?
          </p>

          <button
            onClick={() => navigate("/register")}
            style={{
              background: "none",
              border: "none",
              color: "#2563eb",
              fontWeight: "600",
              cursor: "pointer",
              fontSize: "15px"
            }}
          >
            Create an account
          </button>

        </div>

      </div>

    </div>

  );

}

export default Login;