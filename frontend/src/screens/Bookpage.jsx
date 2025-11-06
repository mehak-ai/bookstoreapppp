import React from "react";
import { Card } from "react-bootstrap";
import Rating from "../Components/Rating";
import { Link } from "react-router-dom";
import "./Bookpage.css";

const BookPage = ({ book }) => {
  // Debug book data
  console.log("Rendering book:", book);

  if (!book || !book._id) {
    return <div>No book data available</div>;
  }

  return (
    <>
      <Card style={{ height: '550px' }} className="my-3 p-3 rounded d-flex flex-column">
        <Link to={`./books/${book._id}`}>
          <Card.Img src={book.cover_image} variant="top" style={{ height: '400px', objectFit: 'cover' }} />
        </Link>
        <Card.Body>
          <Link to={`./books/${book._id}`}>
            <Card.Title as="div">
              <strong>{book.title}</strong>
            </Card.Title>
          </Link>
          <Card.Text as="div">
            <Rating value={book.rating} text={`${book.tot} rating`} />
          </Card.Text>
          <Card.Text as="div">${book.price}</Card.Text>
          {book.Stock === 0 ? (
            <Card.Text as="div" className="text-danger">
              Out of Stock
            </Card.Text>
          ) : (
            <Card.Text as="div" className="text-success">
              In Stock
            </Card.Text>
          )}
        </Card.Body>
      </Card>
    </>
  );
};

export default BookPage;
