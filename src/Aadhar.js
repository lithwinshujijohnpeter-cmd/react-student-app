import React, { useState } from "react";
import "./App.css";

function Aadhar() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [address, setAddress] = useState("");
  const [view, setView] = useState("front");

  return (
    <div className="container">
      <h2>Aadhaar Card</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input type="date" onChange={(e) => setDob(e.target.value)} />

      <select onChange={(e) => setGender(e.target.value)}>
        <option value="">Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <input placeholder="Aadhaar Number" onChange={(e) => setAadhar(e.target.value)} />
      <input placeholder="Address" onChange={(e) => setAddress(e.target.value)} />

      <div className="buttons">
        <button onClick={() => setView("front")}>Front</button>
        <button onClick={() => setView("back")}>Back</button>
      </div>

      {view === "front" ? (
        <div className="card">
          <div className="header">Government of India</div>
          <div className="content">
            <div className="photo"></div>
            <div>
              <p><b>Name:</b> {name}</p>
              <p><b>DOB:</b> {dob}</p>
              <p><b>Gender:</b> {gender}</p>
              <p><b>Aadhaar:</b> {aadhar}</p>
              <p><b>Address:</b> {address}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="header">Back Side</div>
          <div className="back">
            <p><b>Name:</b> {name}</p>
              <p><b>Aadhaar:</b> {aadhar}</p>
              <p><b>Address:</b> {address}</p>
              <h4>www.myaadhar.com</h4>
          </div>
        </div>
      )}
    </div>
  );
}

export default Aadhar;
