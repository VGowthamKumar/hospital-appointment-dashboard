import React, { useState } from "react";

const slots = ["10:00 AM", "11:00 AM", "12:00 PM", "3:00 PM", "4:00 PM"];

function AppointmentForm({ doctor, addAppointment, appointments }) {

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const isBooked = appointments.some(
    a =>
      a.doctor === doctor.name &&
      a.date === date &&
      a.time === time
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isBooked) {
      alert("Slot already booked!");
      return;
    }

    addAppointment({
      patient: name,
      doctor: doctor.name,
      date,
      time
    });

    setName("");
    setDate("");
    setTime("");
  };

  return (
    <div>

      <h2>Book with {doctor.name}</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        >
          <option value="">Select Time</option>

          {slots.map(slot => (
            <option key={slot} value={slot}>{slot}</option>
          ))}

        </select>

        <button type="submit">Confirm</button>

      </form>

    </div>
  );
}

export default AppointmentForm;
