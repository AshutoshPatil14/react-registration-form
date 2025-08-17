import React from "react";

const Step3 = ({ userData }) => {
  return (
    <div className="box">
      <label htmlFor="">Name</label>
      <h4
        style={{
          backgroundColor: "#323232ff",
          padding: "5px",
          borderRadius: "7px",
        }}
      >
        {userData.name}
      </h4>
      <label htmlFor="">Email</label>
      <h4
        style={{
          backgroundColor: "#323232ff",
          padding: "5px",
          borderRadius: "7px",
        }}
      >
        {userData.email}
      </h4>
      <label htmlFor="">Number</label>
      <h4
        style={{
          backgroundColor: "#323232ff",
          padding: "5px",
          borderRadius: "7px",
        }}
      >
        {userData.mobile}
      </h4>
      <label htmlFor="">username</label>
      <h4
        style={{
          backgroundColor: "#323232ff",
          padding: "5px",
          borderRadius: "7px",
        }}
      >
        {userData.username}
      </h4>
      <label htmlFor="">password</label>
      <h4
        style={{
          backgroundColor: "#323232ff",
          padding: "5px",
          borderRadius: "7px",
        }}
      >
        {userData.password}
      </h4>
    </div>
  );
};

export default Step3;
