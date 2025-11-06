
import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

const Filter = ({ applyFilter }) => {
  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [rating, setRating] = useState("");

  const handleFilter = (e) => {
    e.preventDefault();
    applyFilter({ category, priceRange, rating });
  };

  return (
    <Form onSubmit={handleFilter}>
      <Form.Group controlId="category">
        <Form.Label>Category</Form.Label>
        <Form.Control
          as="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All</option>
          <option value="fiction">Fiction</option>
          <option value="non-fiction">Non-Fiction</option>
        </Form.Control>
      </Form.Group>

      <Form.Group controlId="priceRange">
        <Form.Label>Price Range</Form.Label>
        <Form.Control
          as="select"
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
        >
          <option value="">All</option>
          <option value="0-10">0-10</option>
          <option value="10-20">10-20</option>
          <option value="20-50">20-50</option>
        </Form.Control>
      </Form.Group>

      <Form.Group controlId="rating">
        <Form.Label>Rating</Form.Label>
        <Form.Control
          as="select"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="">All</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
        </Form.Control>
      </Form.Group>

      <Button variant="primary" type="submit">
        Apply Filter
      </Button>
    </Form>
  );
};

export default Filter;