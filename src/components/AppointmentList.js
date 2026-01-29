import React from "react";

function AppointmentList({ appointments, cancelAppointment }) {

  return (
    <div>

      <h2>Booked Appointments</h2>

      {appointments.length === 0 && <p>No appointments yet.</p>}

      {appointments.map((app, index) => (
        <div key={index} className="card">

          <p>Patient: {app.patient}</p>
          <p>Doctor: {app.doctor}</p>
          <p>Date: {app.date}</p>
          <p>Time: {app.time}</p>

          <button onClick={() => cancelAppointment(index)}>
            Cancel
          </button>

        </div>
      ))}

    </div>
  );
}

export default AppointmentList;
