import React, { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";
import Dropdown from "./Dropdown";
import Header from "./Header";
import { Route, Routes } from "react-router-dom";
import Fetch from "./Fetch";

function Home() {
  const [allUserData, setAllUserData] = useState([]);
  return (
    <div>
      <Routes>
        <Route path="/" element={<Header />} />
        <Route
          path="/signup"
          element={<Signup allUser={allUserData} setAllUser={setAllUserData} />}
        />
        <Route path="/login" element={<Login allUser={allUserData} />} />
        <Route path="/dropdown" element={<Dropdown />} />
        <Route path="/fetch" element={<Fetch />} />
      </Routes>
    </div>
  );
}

export default Home;
