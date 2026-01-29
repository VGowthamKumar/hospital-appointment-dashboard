import React, { useState, useEffect } from "react";
import DoctorList from "./components/DoctorList";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import "./App.css";

function App() {

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("appointments"));
    if (saved) setAppointments(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const addAppointment = (appointment) => {
    setAppointments([...appointments, appointment]);
  };

  const cancelAppointment = (index) => {
    const updated = appointments.filter((_, i) => i !== index);
    setAppointments(updated);
  };

  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2>🏥 Hospital</h2>
        <p>Dashboard</p>
        <p>Appointments</p>
        <p>Doctors</p>
      </div>

      <div className="main">

        <h1>Appointment Dashboard</h1>

        <div className="stats">
          <div className="stat-card">
            <h3>Total Appointments</h3>
            <p>{appointments.length}</p>
          </div>

          <div className="stat-card">
            <h3>Available Doctors</h3>
            <p>4</p>
          </div>
        </div>

        <DoctorList selectDoctor={setSelectedDoctor} />

        {selectedDoctor && (
          <AppointmentForm
            doctor={selectedDoctor}
            addAppointment={addAppointment}
            appointments={appointments}
          />
        )}

        <AppointmentList
          appointments={appointments}
          cancelAppointment={cancelAppointment}
        />

      </div>
    </div>
  );
}

export default App;
