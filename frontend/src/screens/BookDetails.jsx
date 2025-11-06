import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { listBooksDetails } from "../actions/productActions";
import { addToCart } from "../actions/cartAction"; // Import addToCart action
import { Link, useParams, useNavigate } from "react-router-dom";
import Rating from "../Components/Rating";
import Loader from "../Components/shared/loader";
import Message from "../Components/shared/Message";
import {
  Row,
  Col,
  ListGroup,
  Button,
  Image,
  ListGroupItem,
  Form,
} from "react-bootstrap";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // useNavigate instead of history
  const [qty, setQty] = useState(1); // Default qty to 1
  const dispatch = useDispatch();

  const bookDetails = useSelector((state) => state.bookDetails);
  const { loading, error, book } = bookDetails;

  useEffect(() => {
    dispatch(listBooksDetails(id));
  }, [dispatch, id]);

  const addToCartHandler = () => {
    // Dispatch the action to add the book to the cart
    dispatch(addToCart(book._id, qty)); 
    
    // Navigate to the cart page with query parameters
    navigate(`/cart/bookId=${book._id}&qty=${qty}`); 
  };
  
  

  return (
    <div>
      <Link to="/" className="btn btn-light">
        <i className="fa-solid fa-arrow-left"></i> &nbsp; GO BACK
      </Link>
      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger"> {error} </Message>
      ) : (
        book && (
          <Row className="my-3">
            <Col md={4}>
              <Image src={book.cover_image} alt={book.title} fluid />
            </Col>
            <Col md={5}>
              <ListGroup variant="flush">
                <ListGroupItem>
                  <h3>{book.title}</h3>
                </ListGroupItem>
                <ListGroupItem>
                  <Rating value={book.rating} text={`${book.tot} Reviews`} />
                </ListGroupItem>
                <ListGroupItem>Price: ${book.price}</ListGroupItem>
                <ListGroupItem>{book.description}</ListGroupItem>
              </ListGroup>
            </Col>
            <Col md={3}>
              <ListGroup>
                <ListGroupItem>
                  <Row>
                    <Col>Status:</Col>
                    <Col>{book.Stock > 0 ? "In Stock" : "Out of Stock"}</Col>
                  </Row>
                </ListGroupItem>
                {book.Stock > 0 && (
                  <ListGroupItem>
                    <Row>
                      <Col>Qty</Col>
                      <Col>
                        <Form.Control
                          as="select"
                          value={qty}
                          onChange={(e) => setQty(Number(e.target.value))}
                        >
                          {[...Array(book.Stock).keys()].map((x) => (
                            <option key={x + 1} value={x + 1}>
                              {x + 1}
                            </option>
                          ))}
                        </Form.Control>
                      </Col>
                    </Row>
                  </ListGroupItem>
                )}
                <ListGroupItem className="d-flex justify-content-center">
                  <Button
                    className="btn-block w-100"
                    type="button"
                    onClick={addToCartHandler}
                  >
                    Add to Cart
                  </Button>
                </ListGroupItem>
              </ListGroup>
            </Col>
          </Row>
        )
      )}
    </div>
  );
};

export default BookDetails;