import { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState("cm");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");

  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  const calculateBMI = () => {
    let heightInMeter;

    if (unit === "cm") {
      if (!height || height <= 0) {
        alert("Enter valid height");
        return;
      }

      heightInMeter = height / 100;
    } else {
      if ((!feet && !inches) || feet < 0 || inches < 0 || inches >= 12) {
        alert("Enter valid feet and inches");
        return;
      }

      const heightInCm =
        parseFloat(feet) * 30.48 +
        parseFloat(inches) * 2.54;

      heightInMeter = heightInCm / 100;
    }

    if (!weight || weight <= 0) {
      alert("Enter valid weight");
      return;
    }

    const bmiValue =
      weight / (heightInMeter * heightInMeter);

    setBmi(bmiValue.toFixed(2));

    if (bmiValue < 18.5) {
      setMessage("Underweight");
    } else if (bmiValue < 25) {
      setMessage("Normal Weight");
    } else if (bmiValue < 30) {
      setMessage("Overweight");
    } else {
      setMessage("Obese");
    }
  };

  const clearFields = () => {
    setWeight("");
    setHeight("");
    setFeet("");
    setInches("");
    setBmi("");
    setMessage("");
    setUnit("cm");
  };

  return (
    <div className="page">
      <div className="container">

        <button className="refreshBtn" onClick={clearFields}>
          ↻
        </button>

        <h1>BMI Calculator</h1>
        <p className="subtitle">
          Check your Body Mass Index
        </p>

        <label>Weight (kg)</label>

        <input
          type="number"
          placeholder="Enter your weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <label>Height Unit</label>

        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        >
          <option value="cm">Centimeter</option>
          <option value="feet">Feet & Inches</option>
        
        </select>

        {unit === "cm" ? (
          <input
            type="number"
            placeholder="Enter height in cm"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        ) : (
          <div className="heightInputs">
            <input
              type="number"
              placeholder="Feet"
              value={feet}
              onChange={(e) => setFeet(e.target.value)}
            />

            <input
              type="number"
              placeholder="Inches"
              value={inches}
              onChange={(e) => setInches(e.target.value)}
            />
          </div>
        )}

        <button className="calculateBtn" onClick={calculateBMI}>
          Calculate BMI
        </button>

        {bmi && (
          <div className="result">

            <p className="resultTitle">Your BMI</p>

            <h2>{bmi}</h2>

            <h3>{message}</h3>

          </div>
        )}

      </div>
    </div>
  );
}

export default App;