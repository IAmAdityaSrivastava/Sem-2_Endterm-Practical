import React, { useState } from "react";
import "./App.css";
export default function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);
  const checkArmstrong = (e) => {
    e.preventDefault();
    if (!number || isNaN(number) || Number(number) < 0) {
      setResult({
        status: "error",
        message: "Please enter a valid positive integer."
      });
      return;
    }
    const cleanStr = number.trim();
    const totalDigits = cleanStr.length;
    let computedSum = 0;
    for (let i = 0; i < totalDigits; i++) {
      const singleDigit = parseInt(cleanStr[i], 10);
      computedSum += Math.pow(singleDigit, totalDigits);
    }
    const originalNum = parseInt(cleanStr, 10);
    const isValid = computedSum === originalNum;
    if (isValid) {
      setResult({
        status: "valid",
        message: `🎉 Success! ${originalNum} is an Armstrong number because the sum of its powers equals ${computedSum}.`
      });
    } else {
      setResult({
        status: "invalid",
        message: `❌ Failed. ${originalNum} is not an Armstrong number. The sum of its powers calculated out to ${computedSum}.`
      });
    }
  };
  const resetForm = () => {
    setNumber("");
    setResult(null);
  };
  return (
    <div className="page-wrapper">
      <div className="checker-card">
        <h1>Armstrong Checker</h1>
        <p className="subtitle">
          Verify if the sum of a number's digits raised to its total number of digits equals the original value.
        </p>
        <form onSubmit={checkArmstrong}>
          <input
            type="number"
            className="styled-input"
            placeholder="Try 153, 370, or 1634"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            min="0"
          />
          <div className="button-layout">
            <button type="submit" className="btn btn-primary">Verify</button>
            <button type="button" className="btn btn-secondary" onClick={resetForm}>Reset</button>
          </div>
        </form>
        {result && (
          <div className={`alert-box alert-${result.status}`}>
            {result.message}
          </div>
        )}
      </div>
    </div>
  );
}