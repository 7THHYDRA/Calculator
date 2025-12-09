import React, { useState,useEffect} from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { Nav, Navbar, Row, Col, Container, Button } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";

function BasicCalculator() {
  const calculatorDisplay = document.getElementById("calInput");
  const [input, setInput] = useState("");
  const [justEvaluated, setJustEvaluated] = useState(false);
  const clearButton = document.getElementById("clearBtn");
  const regex = [/^\s*\d+(?:\.\d+)?(?:\s*[+\-*/]\s*\d+(?:\.\d+)?)*\s*$/];

  //handle keydown

  // const handleKeydown = () => {
  //   calculatorDisplay.addEventListener("keydown", function (event) {
  //     const key = event.key;  
  //     const regex = /^[0-9+\-*/.=]$/;  
      
  //     if (regex.test(key)) {
  //       setInput(input + key);
  //     } else {
  //       setInput(input);
  //     }
  //   });
  // };

  useEffect(() => {
  const handleKeydown = (event) => {
    const key = event.key;
    const allowed = /^[0-9+\-*/.=]$/;

    if (allowed.test(key)) {
      setInput((prev) => prev + key);
    } 
    else if (key === "Enter") {
      handleEquals();
    }
    else if (key === "Backspace" || key === "delete"  ) {
      setInput((prev) => prev.slice(0, -1));
    }
    else if (key === "Escape") {
      setInput("");
    }
  };

  window.addEventListener("keydown", handleKeydown);
  return () => window.removeEventListener("keydown", handleKeydown);
}, [input]);


  // Handle number and operator input
  const handleClick = (value) => {
    const operators = ["+", "-", "x", "÷"];
    if (justEvaluated) {
      // Start new input after evaluation
      if (operators.includes(value)) {
        setInput(input + value); // allow operator after result
      } else {
        setInput(value); // start fresh
      }
      setJustEvaluated(false);
      return;
    }

    // Replace last operator if needed
    if (operators.includes(input.slice(-1)) && operators.includes(value)) {
      setInput((prev) => prev.slice(0, -1) + value);
      return;
    }

    setInput((prev) => prev + value);
  };

  const handleDelAppear = () => {
    document.getElementById("clearBtn").innerHTML = "DEL";
  };

  // Clear display
  const handleClearOrDelete = () => {
    if (input.length === 0 || justEvaluated) {
      // AC behavior: do nothing (or reset if needed)
      setInput("");
      setJustEvaluated(false);
    } else {
      // DEL behavior: remove last character
      setInput(input.slice(0, -1));
    }
  };

  // Toggle negative/positive
  const handleSign = () => {
    if (!input) return;
    if (input.startsWith("-")) {
      setInput(input.substring(1));
    } else {
      setInput("-" + input);
    }
  };

  // Percentage
  const handlePercent = () => {
    if (!input) return;
    setInput(String(parseFloat(input) / 100));
  };

  // Calculate result
  const handleEquals = () => {
    try {
      const expression = input.replace(/x/g, "*").replace(/÷/g, "/");
      let result = Function("return " + expression)();

      // If result is very large or very small, convert to exponential
      if (
        Math.abs(result) >= 1e10 ||
        (Math.abs(result) > 0 && Math.abs(result) < 1e-10)
      ) {
        result = result.toExponential(6); // 6 digits after decimal
      }

      setInput(String(result));
      setJustEvaluated(true);
    } catch {
      setInput("Error");
      setJustEvaluated(true);
    }
  };
  return (
    <Container className="calculator-container my-5 p-3">
      {/* Title */}
      <Row>
        <Col className="text-white text-center pb-2">Calculator</Col>
      </Row>

      {/* Display */}
      <Row>
        <Col className="calculator-display" id="calInput">
          {input || "0"}
        </Col>
      </Row>

      {/* Row 1 */}
      <Row className="calculator-row">
        <Col
          id="clearBtn"
          className="calculator-button"
          onClick={handleClearOrDelete}
        >
          {input.length === 0 || justEvaluated ? "AC" : "DEL"}
        </Col>
        <Col className="calculator-button" onClick={handleSign}>
          +/-
        </Col>
        <Col className="calculator-button" onClick={handlePercent}>
          %
        </Col>
        <Col
          className="calculator-button calculator-operator"
          onClick={() => handleClick("÷")}
        >
          ÷
        </Col>
      </Row>

      {/* Row 2 */}
      <Row className="calculator-row">
        <Col className="calculator-button" onClick={() => handleClick("7")}>
          7
        </Col>
        <Col className="calculator-button" onClick={() => handleClick("8")}>
          8
        </Col>
        <Col className="calculator-button" onClick={() => handleClick("9")}>
          9
        </Col>
        <Col
          className="calculator-button calculator-operator"
          onClick={() => handleClick("x")}
        >
          x
        </Col>
      </Row>

      {/* Row 3 */}
      <Row className="calculator-row">
        <Col className="calculator-button" onClick={() => handleClick("4")}>
          4
        </Col>
        <Col className="calculator-button" onClick={() => handleClick("5")}>
          5
        </Col>
        <Col className="calculator-button" onClick={() => handleClick("6")}>
          6
        </Col>
        <Col
          className="calculator-button calculator-operator"
          onClick={() => handleClick("-")}
        >
          -
        </Col>
      </Row>

      {/* Row 4 */}
      <Row className="calculator-row">
        <Col className="calculator-button" onClick={() => handleClick("1")}>
          1
        </Col>
        <Col className="calculator-button" onClick={() => handleClick("2")}>
          2
        </Col>
        <Col className="calculator-button" onClick={() => handleClick("3")}>
          3
        </Col>
        <Col
          className="calculator-button calculator-operator"
          onClick={() => handleClick("+")}
        >
          +
        </Col>
      </Row>

      {/* Row 5 */}
      <Row className="calculator-row">
        <Col
          xs={6}
          className="calculator-button calculator-zero"
          onClick={() => handleClick("0")}
        >
          0
        </Col>
        <Col className="calculator-button" onClick={() => handleClick(".")}>
          .
        </Col>
        <Col
          className="calculator-button calculator-equals"
          onClick={handleEquals}
        >
          =
        </Col>
      </Row>
    </Container>
  );
}

export default BasicCalculator;
