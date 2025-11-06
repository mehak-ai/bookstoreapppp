// Banner.js
import React from "react";
import { Container } from "react-bootstrap";
import SearchBar from "./SearchBar";

const Banner = () => {
  return (
    <Container className="bg-dark text-white p-5 mb-4">
      <h1 style={{ fontWeight: "bold", color: "#FFFFFF" }}>Welcome to Bookstore</h1>
      <p>Discover your next favorite book</p>
      <SearchBar />
    </Container>
  );
};

export default Banner;