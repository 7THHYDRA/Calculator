import "./App.css";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { Nav, Navbar } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import "./App.css"; // Optional for styling
import BasicCalculator from "./Components/BasicCalculator.jsx";


function App() {
  return (
    <>
      <Navbar>
        <Navbar.Brand href="/">Basic Calculator</Navbar.Brand>
      </Navbar>
      {<BasicCalculator />}
    </>
  );
}

export default App;
