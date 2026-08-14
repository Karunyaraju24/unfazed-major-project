import { useEffect, useState } from "react";
import API from "../api/axios";

function TherapistProfileEditor() {

  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    specializations: "",
    languages: ""
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchProfile = async () => {

    try {

      const token =
        localStorage.getItem("therapistToken");

      const response = await API.get(
        "/therapist/profile",
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      const therapist =
        response.data.therapist;

      setFormData({
        name: therapist.name || "",
        bio: therapist.bio || "",
        specializations:
          therapist.specializations?.join(", ") || "",
        languages:
          therapist.languages?.join(", ") || ""
      });

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {
    fetchProfile();
  }, []);


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setSaving(true);

    try {

      const token =
        localStorage.getItem("therapistToken");

      await API.put(
        "/therapist/profile",
        {
          name: formData.name,
          bio: formData.bio,

          specializations:
            formData.specializations
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean),

          languages:
            formData.languages
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      alert(
        "Profile updated successfully"
      );

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to update profile"
      );

    } finally {

      setSaving(false);

    }

  };


  if (loading) {

    return (
      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "14px",
          marginBottom: "30px"
        }}
      >
        <p>Loading profile...</p>
      </div>
    );

  }


  return (

    <div
      style={{
        background: "#1e293b",
        padding: "30px",
        borderRadius: "16px",
        border: "1px solid #334155",
        marginBottom: "30px"
      }}
    >

      <h2
        style={{
          marginBottom: "8px"
        }}
      >
        Edit Profile
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "25px"
        }}
      >
        Update the information patients see
        on your therapist profile.
      </p>


      <form onSubmit={handleSubmit}>

        {/* NAME */}

        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "600"
          }}
        >
          Name
        </label>

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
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
          Bio
        </label>

        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          rows="4"
          placeholder="Tell patients about yourself..."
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
          value={formData.specializations}
          onChange={handleChange}
          placeholder="Anxiety, Depression, Stress"
          style={{
            width: "100%",
            marginBottom: "20px"
          }}
        />

        <p
          style={{
            color: "#94a3b8",
            fontSize: "13px",
            marginTop: "-12px",
            marginBottom: "20px"
          }}
        >
          Separate multiple specializations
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
          value={formData.languages}
          onChange={handleChange}
          placeholder="English, Telugu, Hindi"
          style={{
            width: "100%",
            marginBottom: "25px"
          }}
        />

        <p
          style={{
            color: "#94a3b8",
            fontSize: "13px",
            marginTop: "-17px",
            marginBottom: "20px"
          }}
        >
          Separate multiple languages
          with commas.
        </p>


        {/* SAVE */}

        <button
          type="submit"
          disabled={saving}
          style={{
            width: "100%",
            padding: "13px",
            background:
              saving
                ? "#475569"
                : "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "600",
            cursor:
              saving
                ? "not-allowed"
                : "pointer"
          }}
        >
          {saving
            ? "Saving..."
            : "Save Changes"}
        </button>

      </form>

    </div>

  );

}

export default TherapistProfileEditor;