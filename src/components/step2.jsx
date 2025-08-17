import React from "react";

const Step2 = ({ userData, handleChange }) => {
  return (
    <div className="box">
      <label htmlFor="">Username</label>
      <input
        value={userData.username}
        name="username"
        type="text"
        onChange={handleChange}
      />
      <label htmlFor="">Password</label>
      <input
        value={userData.password}
        name="password"
        type="password"
        onChange={handleChange}
      />
      <label htmlFor="">Confirm Password</label>
      <input
        value={userData.confirmpassword}
        name="confirmpassword"
        type="password"
        onChange={handleChange}
      />
    </div>
  );
};

export default Step2;
