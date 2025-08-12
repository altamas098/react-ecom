import { useEffect, useState } from "react";

function Signup({ allUser, setAllUser }) {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  useEffect(() => {
    console.log("all user", allUser);
  }, [allUser]);

  const handleChange = (e) => {
    let { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };
  // console.log(userData);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !(userData.name && userData.email && userData.password && userData.phone)
    ) {
      alert("Fill all section");
    }
    const exist = allUser.some((value) => value.email === userData.email);
    if (exist) {
      alert("Email already exist.");
      return;
    }
    setAllUser((prev) => [...prev, userData]);

    console.log("new user", userData);
    setUserData({
      name: "",
      email: "",
      password: "",
      phone: "",
    });
    alert("User added succesfully");
  };
  return (
    <>
      <form>
        <h1>Form Component</h1>
        <label htmlFor="name">
          Name:
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Name"
            value={userData.name}
            onChange={handleChange}
          />
        </label>
        <br />
        <label htmlFor="email">
          Email:
          <input
            type="text"
            name="email"
            id="email"
            placeholder="Email"
            value={userData.email}
            onChange={handleChange}
          />
        </label>
        <br />
        <br />
        <label htmlFor="password">
          Password:
          <input
            type="text"
            name="password"
            id="password"
            placeholder="Password"
            value={userData.password}
            onChange={handleChange}
          />
        </label>
        <br />
        <br />
        <label htmlFor="mobile">
          Phone no:
          <input
            type="number"
            name="phone"
            id="mobile"
            placeholder="Mobile number"
            value={userData.phone}
            onChange={handleChange}
          />
        </label>
        <button type="submit" onClick={handleSubmit}>
          Submit
        </button>
      </form>
    </>
  );
}

export default Signup;
