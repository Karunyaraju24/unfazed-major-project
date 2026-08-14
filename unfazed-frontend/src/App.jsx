import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import TherapistLogin from "./pages/TherapistLogin";
import Therapists from "./pages/Therapists";
import TherapistProfile from "./pages/TherapistProfile";
import BookAppointment from "./pages/BookAppointment";
import UserDashboard from "./pages/UserDashboard";
import TherapistDashboard from "./pages/TherapistDashboard";
import TherapistRegister from "./pages/TherapistRegister";
import Navbar from "./components/Navbar";
import UserProtectedRoute from "./components/UserProtectedRoute";
import TherapistProtectedRoute from "./components/TherapistProtectedRoute";
import Home from "./pages/Home";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <main
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "30px 20px"
        }}
      >

        <Routes>

          <Route
            path="/"
            element={
              <Home/>
            }
          />

          <Route
            path="/login"
            element={
              <Login />
            }
          />

          <Route
            path="/register"
            element={
              <Register />
            }
          />

          <Route
            path="/therapist-login"
            element={
              <TherapistLogin />
            }
          />

          <Route
            path="/therapists"
            element={
              <Therapists />
            }
          />

          <Route
            path="/therapist/:slug"
            element={
              <TherapistProfile />
            }
          />

          <Route
            path="/book/:therapistId"
            element={
              <UserProtectedRoute>
                <BookAppointment />
              </UserProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <UserProtectedRoute>
                <UserDashboard />
              </UserProtectedRoute>
            }
          />

          <Route
            path="/therapist-dashboard"
            element={
              <TherapistProtectedRoute>
                <TherapistDashboard />
              </TherapistProtectedRoute>
            }
          />

          <Route
           path="/therapist-register"
           element={<TherapistRegister />}
          />

        </Routes>


      </main>

    </BrowserRouter>

  );

}


export default App;