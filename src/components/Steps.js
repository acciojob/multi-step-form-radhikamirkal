import React from "react";

const Step = ({ step, nextStep, prevStep, handleChange, handleSubmit, formData }) => {

  if (step === 1) {
    return (
      <div>
        <h2>User Details</h2>

        <input
          id="first_name"
          placeholder="First Name"
          value={formData.first_name}
          onChange={handleChange}
        />

        <input
          id="last_name"
          placeholder="Last Name"
          value={formData.last_name}
          onChange={handleChange}
        />

        <button onClick={nextStep}>Next</button>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div>
        <h2>Car Details</h2>

        <input
          id="model"
          placeholder="Car Model"
          value={formData.model}
          onChange={handleChange}
        />

        <input
          id="car_price"
          placeholder="Car Price"
          value={formData.car_price}
          onChange={handleChange}
        />

        <button onClick={prevStep}>Previous</button>
        <button onClick={nextStep}>Next</button>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div>
        <h2>Payment Details</h2>

        <input
          id="card_info"
          placeholder="Card Info"
          value={formData.card_info}
          onChange={handleChange}
        />

        <input
          id="expiry_date"
          placeholder="Expiry Date"
          value={formData.expiry_date}
          onChange={handleChange}
        />

        <button onClick={prevStep}>Previous</button>
        <button onClick={handleSubmit}>Submit</button>
      </div>
    );
  }

  return null;
};

export default Step;