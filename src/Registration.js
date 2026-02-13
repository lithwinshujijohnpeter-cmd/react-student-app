import React, { useState } from "react";
import "./App.css";

function Registration() {
  const [data, setData] = useState({
    name: "",
    dob: "",
    gender: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    department: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registered Successfully ✅");
    console.log(data);
  };

  return (
    <div className="container">
      <h2>Student Registration</h2>

      <form className="form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input type="date" name="dob" onChange={handleChange} required />

        <select name="gender" onChange={handleChange} required>
          <option value="">Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input name="phone" placeholder="Phone" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input name="address" placeholder="Address" onChange={handleChange} required />
        <input name="city" placeholder="City" onChange={handleChange} required />
        <input name="state" placeholder="State" onChange={handleChange} required />
        <input name="pincode" placeholder="Pincode" onChange={handleChange} required />
        <input name="department" placeholder="Department" onChange={handleChange} required />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Registration;
