import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login({ allUserData }) {
  const [newUserData, setNewUserData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUserData((prev) => ({ ...prev, [name]: { value } }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!(newUserData.email && newUserData.password)) {
      alert("Please provide email and password");
    }

    const validUser = allUserData.some(
      (value) =>
        value.email === newUserData.email &&
        value.password === newUserData.password
    );

    if (!validUser) {
      alert("Email or Password is wrong");
    } else {
      navigate("/");
    }
  };

  return (
    <>
      <h1>Login Page</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">
          <input
            name="email"
            type="text"
            id="email"
            value={newUserData.email}
            onChange={handleInputChange}
          />
        </label>
        <label htmlFor="password">
          <input
            name="password"
            type="text"
            id="pasword"
            value={newUserData.password}
            onChange={handleInputChange}
          />
        </label>
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default Login;
