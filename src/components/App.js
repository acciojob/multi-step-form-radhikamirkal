import React, { useState } from "react";
import Step from "./Steps";
import "./../styles/App.css";

function App() {

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    model: "",
    car_price: "",
    card_info: "",
    expiry_date: ""
  });

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData({
      ...formData,
      [id]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div id="main">

      <Step
        step={step}
        nextStep={nextStep}
        prevStep={prevStep}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        formData={formData}
      />

    </div>
  );
}

export default App;