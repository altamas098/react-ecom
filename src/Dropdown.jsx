import React, { useState } from "react";
const data = {
  india: {
    states: {
      Maharashtra: ["Mumbai", "Pune", "Nagpur"],
      Karnataka: ["Bengaluru", "Mysuru", "Mangalore"],
      TamilNadu: ["Chennai", "Coimbatore", "Madurai"],
      Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
      Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
      WestBengal: ["Kolkata", "Siliguri", "Durgapur"],
      Punjab: ["Chandigarh", "Amritsar", "Ludhiana"],
      Haryana: ["Gurugram", "Faridabad", "Panipat"],
      Telangana: ["Hyderabad", "Warangal", "Nizamabad"],
      UttarPradesh: ["Lucknow", "Kanpur", "Agra"],
      Bihar: ["Patna", "Gaya", "Bhagalpur"],
      Odisha: ["Bhubaneswar", "Cuttack", "Rourkela"],
    },
  },
  usa: {
    states: {
      California: ["Los Angeles", "San Francisco", "San Diego"],
      NewYork: ["New York City", "Buffalo", "Rochester"],
    },
  },
  germany: {
    states: {
      Bavaria: ["Munich", "Nuremberg", "Augsburg"],
      Berlin: ["Berlin", "Potsdam", "Cottbus"],
    },
  },
};

function Dropdown() {
  const [selectedData, setSelectedData] = useState({
    country: "",
    state: "",
    city: "",
  });

  const handleSelectionChange = (e) => {
    const { name, value } = e.target;
    setSelectedData((prev) => {
      if (name === "country") {
        return { country: value, state: "", city: "" };
      } else if (name === "state") {
        return { ...prev, state: value, city: "" };
      } else return { ...prev, city: value };
    });
  };

  const countryOption = Object.keys(data);
  const stateOption = selectedData.country
    ? Object.keys(data[selectedData.country].states)
    : [];
  const cityOption =
    selectedData.country && selectedData.state
      ? data[selectedData.country].states[selectedData.state]
      : [];
  console.log(selectedData);
  return (
    <div>
      <h1>Drop Down selection</h1>
      <label>
        Country:
        <select
          name="country"
          value={setSelectedData.country}
          onChange={handleSelectionChange}>
          <option value="">Select Country</option>
          {countryOption.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </label>
      <br />
      <br />
      <label>
        State:
        <select
          disabled={!selectedData.country}
          name="state"
          value={setSelectedData.state}
          onChange={handleSelectionChange}>
          <option value="">Select Country</option>
          {stateOption.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </label>
      <br />
      <br />
      <label>
        City:
        <select
          disabled={!(selectedData.state && selectedData.country)}
          name="city"
          value={setSelectedData.city}
          onChange={handleSelectionChange}>
          <option value="">Select Country</option>
          {cityOption.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default Dropdown;
