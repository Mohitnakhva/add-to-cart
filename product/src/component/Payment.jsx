import React, { useState } from "react";
import "./Payment.css";

const Payment = () => {
  const [method, setMethod] = useState("card");
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    upiId: "",
    name: "",
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (method === "card") {
      return (
        formData.cardNumber.length === 16 &&
        formData.expiry &&
        formData.cvv.length === 3 &&
        formData.name.trim().length > 0
      );
    } else if (method === "upi") {
      return formData.upiId.includes("@") && formData.name.trim().length > 0;
    } else {
      return formData.name.trim().length > 0;
    }
  };

  const handlePayment = () => {
    if (!validate()) {
      alert("Please fill in all required fields correctly.");
      return;
    }

    // Simulate payment processing
    setTimeout(() => {
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="payment-wrapper">
      <h2 className="fade-in">💳 Choose Your Payment Method</h2>

      {success ? (
        <div className="confirmation fade-in">
          <h3>✅ Payment Successful!</h3>
          <p>Thank you for your purchase. Your order has been placed.</p>
        </div>
      ) : (
        <div className="payment-form fade-in">
          <div className="radio-group">
            <label>
              <input
                type="radio"
                value="card"
                checked={method === "card"}
                onChange={() => setMethod("card")}
              />
              Credit/Debit Card
            </label>
            <label>
              <input
                type="radio"
                value="upi"
                checked={method === "upi"}
                onChange={() => setMethod("upi")}
              />
              UPI
            </label>
            <label>
              <input
                type="radio"
                value="cod"
                checked={method === "cod"}
                onChange={() => setMethod("cod")}
              />
              Cash on Delivery
            </label>
          </div>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          {method === "card" && (
            <>
              <input
                type="text"
                name="cardNumber"
                placeholder="Card Number (16 digits)"
                maxLength="16"
                value={formData.cardNumber}
                onChange={handleChange}
              />
              <input
                type="text"
                name="expiry"
                placeholder="Expiry (MM/YY)"
                value={formData.expiry}
                onChange={handleChange}
              />
              <input
                type="text"
                name="cvv"
                placeholder="CVV"
                maxLength="3"
                value={formData.cvv}
                onChange={handleChange}
              />
            </>
          )}

          {method === "upi" && (
            <>
              <input
                type="text"
                name="upiId"
                placeholder="UPI ID (e.g., user@bank)"
                value={formData.upiId}
                onChange={handleChange}
              />
            </>  
          )}

          <button onClick={handlePayment}>Proceed to Pay</button>
        </div>
      )}
    </div>
  );
};

export default Payment;
