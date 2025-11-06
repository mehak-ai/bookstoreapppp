import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import searchBooks from '../shared/api/booksApi';
import { Row, Col, ListGroup, Image, Card, Form, Button } from 'react-bootstrap';

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const books = useSelector((state) => state.productList.books); // assuming you have a productList state with a books array

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    if (e.target.value === '') {
      setSearchResults([]);
      return;
    }
    const results = books.filter((book) =>
      book.title.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setSearchResults(results);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchBooks(searchTerm)
      .then((results) => {
        setSearchResults(results);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="justify-content-center">
        <Col md={10}>
          <Form.Control
            type="search"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search for books..."
            className="form-control-sm"
            style={{ height: '35px' }}
          />
        </Col>
        <Col md={2}>
          <Button type="submit" variant="primary" size="sm">
            Search
          </Button>
        </Col>
      </Row>
      {searchResults.length > 0 && (
        <ListGroup variant="flush">
          {searchResults.map((book) => (
            <ListGroup.Item key={book.id}>
              <Row>
                <Col md={1}>
                  <Image src={book.cover_image} alt={book.title} fluid rounded />
                </Col>
                <Col md={10}>
                  <h3>{book.title}</h3>
                  <p>Author: {book.author}</p>
                  <p>Rating: {book.rating}</p>
                  <a href={`/books/${book._id}`}>View Book</a>
                </Col>
              </Row>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </Form>
  );
};

export default SearchBar;