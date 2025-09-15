import React, { useState } from "react";
import "./App.css"; // optional external CSS if you want to separate styles

export default function App() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    dob: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.firstName) newErrors.firstName = "First name is required";
    if (!form.lastName) newErrors.lastName = "Last name is required";
    if (!form.email) newErrors.email = "Email ID is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email";
    if (!form.phone) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone))
      newErrors.phone = "Phone must be 10 digits";
    if (!form.country) newErrors.country = "Please select country";
    if (!form.dob) newErrors.dob = "Date of birth required";
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 8)
      newErrors.password = "Password must be 8+ chars";
    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords must match";
    if (!form.terms) newErrors.terms = "Accept terms to proceed";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Registration successful!");
      console.log("Form Data:", form);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto", fontFamily: "Arial, sans-serif" }}>
      <div style={{ backgroundColor: "#2196f3", color: "#fff", padding: "10px 20px", fontSize: 20 }}>
        Input Validation
      </div>
      <form onSubmit={handleSubmit} style={{ backgroundColor: "#f7f7f7", padding: 20 }}>
        <h2>Create Account</h2>

        <div style={{ display: "flex", gap: "20px" }}>
          <div style={{ flex: 1 }}>
            <label>
              First Name *
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
              />
            </label>
            {errors.firstName && <p className="error">{errors.firstName}</p>}
          </div>
          <div style={{ flex: 1 }}>
            <label>
              Last Name *
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
              />
            </label>
            {errors.lastName && <p className="error">{errors.lastName}</p>}
          </div>
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          <div style={{ flex: 1 }}>
            <label>
              Email *
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </label>
            {errors.email && <p className="error">{errors.email}</p>}
          </div>
          <div style={{ flex: 1 }}>
            <label>
              Phone *
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </label>
            {errors.phone && <p className="error">{errors.phone}</p>}
          </div>
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          <div style={{ flex: 1 }}>
            <label>
              Country *
              <select name="country" value={form.country} onChange={handleChange}>
                <option value="">Select...</option>
                <option>India</option>
                <option>USA</option>
                <option>UK</option>
                <option>Australia</option>
                <option>Other</option>
              </select>
            </label>
            {errors.country && <p className="error">{errors.country}</p>}
          </div>
          <div style={{ flex: 1 }}>
            <label>
              Date of Birth *
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
              />
            </label>
            {errors.dob && <p className="error">{errors.dob}</p>}
          </div>
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          <div style={{ flex: 1 }}>
            <label>
              Password 
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
              />
            </label>
            {errors.password && <p className="error">{errors.password}</p>}
          </div>
          <div style={{ flex: 1 }}>
            <label>
              Confirm Password *
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </label>
            {errors.confirmPassword && (
              <p className="error">{errors.confirmPassword}</p>
            )}
          </div>
        </div>

        <div style={{ marginTop: 10 }}>
          <label>
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
            />{" "}
            I agree to Terms & Conditions
          </label>
          {errors.terms && <p className="error">{errors.terms}</p>}
        </div>

        <button type="submit" style={{ marginTop: 20, padding: "10px 20px" }}>
          Register
        </button>
      </form>

      {/* Inline style for errors */}
      <style>{`
        input, select {
          width: 100%;
          padding: 8px;
          margin-top: 4px;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        .error {
          color: red;
          font-size: 0.85em;
          margin: 4px 0 0;
        }
        button {
          background-color: #2196f3;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        button:hover {
          background-color: #1976d2;
        }
      `}</style>
    </div>
  );
}