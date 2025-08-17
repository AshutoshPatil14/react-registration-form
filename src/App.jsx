import React, { useState } from "react";
import "./App.css";
import Step1 from "./components/step1";
import Step2 from "./components/step2";
import Step3 from "./components/step3";
import toast, { Toaster } from "react-hot-toast";

function App() {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    mobile: "",
    username: "",
    password: "",
    confirmpassword: "",
  });

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
    localStorage.setItem({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (
      userData.name &&
      userData.email &&
      userData.mobile &&
      userData.username &&
      userData.password &&
      userData.confirmpassword
    ) {
      setUserData({
        name: "",
        email: "",
        mobile: "",
        username: "",
        password: "",
        confirmpassword: "",
      });
      toast.success("Submitted Successfully!");
      setStep(1);
    } else {
      toast.error("An unknown error occured\nPlease try again later.");
    }
  };

  const nextStep = () => {
    if (step == 1 && (!userData.name || !userData.email || !userData.mobile)) {
      toast.error("All fields required.");
    } else if (
      step == 1 &&
      userData.name &&
      userData.email &&
      userData.mobile
    ) {
      setStep(step + 1);
    } else if (
      step == 2 &&
      (!userData.username || !userData.password || !userData.confirmpassword)
    ) {
      toast.error("Fill all fields to continue.");
    } else if (
      step == 2 &&
      userData.username &&
      userData.password &&
      userData.confirmpassword
    ) {
      if (userData.password !== userData.confirmpassword) {
        toast.error("Password confirmation doesn't match password.");
      } else if (userData.password === userData.confirmpassword) {
        setStep(step + 1);
      }
    }
  };
  const backStep = () => {
    setStep(step - 1);
  };

  return (
    <>
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toasterId="default"
        toastOptions={{
          // Define default options
          className: "",
          duration: 3000,
          removeDelay: 1000,
          style: {
            background: "#363636",
            color: "#fff",
          },

          // Default options for specific types
          success: {
            duration: 3000,
            iconTheme: {
              primary: "green",
              secondary: "black",
            },
          },
        }}
      />
      <div>
        {step == 1 && <h1>Step 1: Personal Info</h1>}
        {step == 2 && <h1>Step 2: Create Account</h1>}
        {step == 3 && <h1>Step 3: Review & Submit</h1>}
        {step == 1 && <Step1 userData={userData} handleChange={handleChange} />}
        {step == 2 && <Step2 userData={userData} handleChange={handleChange} />}
        {step == 3 && <Step3 userData={userData} />}
        <div className="btn-div">
          {step > 1 ? <button onClick={backStep}>Back</button> : <></>}
          {step > 2 ? (
            <button onClick={handleSubmit}>Submit</button>
          ) : (
            <button onClick={nextStep}>Next</button>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
