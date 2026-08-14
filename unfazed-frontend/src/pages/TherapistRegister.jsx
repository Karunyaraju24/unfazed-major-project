import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function TherapistRegister() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    bio: "",
    specializations: "",
    languages: ""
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
        "/therapist/register",
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,

          bio: formData.bio,

          specializations:
            formData.specializations
              .split(",")
              .map(
                (item) => item.trim()
              )
              .filter(Boolean),

          languages:
            formData.languages
              .split(",")
              .map(
                (item) => item.trim()
              )
              .filter(Boolean)
        }
      );


      localStorage.setItem(
        "therapistToken",
        response.data.token
      );


      alert(
        "Therapist registration successful"
      );


      navigate(
        "/therapist-dashboard"
      );


    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Therapist registration failed"
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div
      style={{
        maxWidth: "650px",
        margin: "40px auto"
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
            color: "#60a5fa",
            fontWeight: "600"
          }}
        >
          Therapist Portal
        </p>


        <h1
          style={{
            fontSize: "36px",
            margin: "10px 0",
            color: "#f8fafc"
          }}
        >
          Join Unfazed
        </h1>


        <p
          style={{
            color: "#94a3b8",
            fontSize: "17px"
          }}
        >
          Create your therapist account and
          start helping people.
        </p>

      </div>


      <div
        style={{
          background: "#1e293b",
          padding: "35px",
          borderRadius: "16px",
          border:
            "1px solid #334155"
        }}
      >

        <form
          onSubmit={handleSubmit}
        >

          {/* NAME */}

          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600"
            }}
          >
            Full Name
          </label>


          <input
            name="name"
            type="text"
            placeholder="Dr. John Smith"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              marginBottom: "20px"
            }}
          />


          {/* EMAIL */}

          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600"
            }}
          >
            Email
          </label>


          <input
            name="email"
            type="email"
            placeholder="doctor@example.com"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              marginBottom: "20px"
            }}
          />


          {/* PASSWORD */}

          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600"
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
            minLength={6}
            required
            style={{
              width: "100%",
              marginBottom: "20px"
            }}
          />


          {/* BIO */}

          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600"
            }}
          >
            Professional Bio
          </label>


          <textarea
            name="bio"
            rows="4"
            placeholder="Tell patients about your experience..."
            value={formData.bio}
            onChange={handleChange}
            style={{
              width: "100%",
              marginBottom: "20px",
              resize: "vertical"
            }}
          />


          {/* SPECIALIZATIONS */}

          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600"
            }}
          >
            Specializations
          </label>


          <input
            name="specializations"
            placeholder="Anxiety, Depression, Stress"
            value={
              formData.specializations
            }
            onChange={handleChange}
            style={{
              width: "100%",
              marginBottom: "8px"
            }}
          />


          <p
            style={{
              color: "#94a3b8",
              fontSize: "13px",
              marginBottom: "20px"
            }}
          >
            Separate specializations
            with commas.
          </p>


          {/* LANGUAGES */}

          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600"
            }}
          >
            Languages
          </label>


          <input
            name="languages"
            placeholder="English, Telugu, Hindi"
            value={formData.languages}
            onChange={handleChange}
            style={{
              width: "100%",
              marginBottom: "25px"
            }}
          />


          <p
            style={{
              color: "#94a3b8",
              fontSize: "13px",
              marginBottom: "25px"
            }}
          >
            Separate languages with commas.
          </p>


          {/* SUBMIT */}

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
              ? "Creating account..."
              : "Create Therapist Account"}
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
              color: "#94a3b8"
            }}
          >
            Already have a therapist account?
          </p>


          <button
            onClick={() =>
              navigate(
                "/therapist-login"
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
            Therapist Login
          </button>

        </div>

      </div>

    </div>

  );

}

export default TherapistRegister;