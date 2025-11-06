import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { listBooks } from "../actions/productActions";
import { Container, Row, Col } from "react-bootstrap";
import BookPage from "./Bookpage";
import Loader from "../Components/shared/loader";
import Message from "../Components/shared/Message";
import Banner from "../Components/shared/Banner";
import SearchBar from "../Components/shared/SearchBar";
import Filter from "../Components/shared/Filter";

const HomePage = () => {
  const dispatch = useDispatch();
  const productList = useSelector((state) => state.productList);
  const loading = productList?.loading;
  const error = productList?.error;
  const books = productList?.books;

  const [filteredBooks, setFilteredBooks] = useState([]);

  useEffect(() => {
    dispatch(listBooks());
  }, [dispatch]);

  useEffect(() => {
    if (books) {
      setFilteredBooks(books);
    }
  }, [books]);

  const applyFilter = (filter) => {
    if (!filter.category && !filter.priceRange && !filter.rating) {
      setFilteredBooks(books);
    } else {
      const filteredBooks = books.filter((book) => {
        if (filter.category && book.category !== filter.category) return false;
        if (filter.priceRange) {
          const [min, max] = filter.priceRange.split("-");
          if (book.price < min || book.price > max) return false;
        }
        if (filter.rating && book.rating < filter.rating) return false;
        return true;
      });
      setFilteredBooks(filteredBooks);
    }
  };

  return (
    <>
      <Banner />
      <Container>
        {loading ? (
          <Loader />
        ) : error ? (
          <Message variant="danger"> {error}</Message>
        ) : (
          <Row>
            <Col md={3}>
              <Filter applyFilter={applyFilter} />
            </Col>
            <Col md={9}>
              <Row>
                {filteredBooks && filteredBooks.length > 0 ? (
                  filteredBooks.map((book) => (
                    <Col key={book._id} md={4} className="mb-4">
                      <BookPage book={book} />
                    </Col>
                  ))
                ) : (
                  <div>No books available</div>
                )}
              </Row>
            </Col>
          </Row>
        )}
      </Container>
    </>
  );
};

export default HomePage;
