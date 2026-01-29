import React, { useState } from "react";

const doctors = [
  { id: 1, name: "Dr. Rajesh", department: "Cardiology" },
  { id: 2, name: "Dr. Priya", department: "Orthopedics" },
  { id: 3, name: "Dr. Kumar", department: "ENT" },
  { id: 4, name: "Dr. Anitha", department: "Cardiology" }
];

function DoctorList({ selectDoctor }) {

  const [filter, setFilter] = useState("All");

  const departments = ["All", "Cardiology", "Orthopedics", "ENT"];

  const filteredDoctors =
    filter === "All"
      ? doctors
      : doctors.filter(d => d.department === filter);

  return (
    <div>

      <h2>Select Department</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        {departments.map(dep => (
          <option key={dep} value={dep}>{dep}</option>
        ))}
      </select>

      <h2>Doctors</h2>

      {filteredDoctors.map(doc => (
        <div key={doc.id} className="card">
          <p><b>{doc.name}</b></p>
          <p>{doc.department}</p>

          <button onClick={() => selectDoctor(doc)}>
            Book Appointment
          </button>
        </div>
      ))}

    </div>
  );
}

export default DoctorList;
