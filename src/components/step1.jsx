import React from "react";

const Step1 = ({ userData, handleChange }) => {
  return (
    <div className="box">
      <label htmlFor="">Name</label>
      <input
        value={userData.name}
        name="name"
        type="text"
        onChange={handleChange}
      />
      <label htmlFor="">Email</label>
      <input
        value={userData.email}
        name="email"
        type="email"
        onChange={handleChange}
      />
      <label htmlFor="">Number</label>
      <input
        value={userData.mobile}
        name="mobile"
        type="tel"
        onChange={handleChange}
      />
    </div>
  );
};

export default Step1;
