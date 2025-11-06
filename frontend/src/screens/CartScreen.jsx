import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  removeFromCart,
  updateCartQuantity,
} from "../actions/cartAction";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Row, Col, ListGroup, Button, Image, Card } from "react-bootstrap";
import Message from "../Components/shared/Message";
import isEqual from "lodash/isEqual";

const CartScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const bookId = queryParams.get("bookId");
  const qty = parseInt(queryParams.get("qty"), 10) || 1;

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems, isEqual);

  useEffect(() => {
    if (bookId) {
      dispatch(addToCart(bookId, qty));
    }
  }, [dispatch, bookId, qty]);

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const updateCartQuantityHandler = (id, qty) => {
    dispatch(updateCartQuantity(id, qty));
  };

  const checkoutHandler = () => {
    navigate("/shipping");
  };

  const increaseQty = (id, qty, countInStock) => {
    if (qty < countInStock) {
      updateCartQuantityHandler(id, qty + 1);
    } else {
      // Display error message
      alert("Sorry, this product is out of stock.");
    }
  };

  const decreaseQty = (id, qty) => {
    if (qty > 1) {
      updateCartQuantityHandler(id, qty - 1);
    } else {
      removeFromCartHandler(id);
    }
  };

  return (
    <div>
      <Link to="/" className="btn btn-light">
        <i className="fa-solid fa-arrow-left"></i> &nbsp; GO BACK
      </Link>
    <Row>
      <Col md={8}>
        <h1>Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <Message>
            Your cart is empty <a href="/">Go Back</a>
          </Message>
        ) : (
          <ListGroup variant="flush">
            {cartItems.map((item) => (
              <ListGroup.Item key={item.book}>
                <Row>
                  <Col md={2}>
                    <Image src={item.image} alt={item.name} fluid rounded />
                  </Col>
                  <Col md={3}>
                    <Link to={`/books/${item.book}`}>{item.name}</Link>
                  </Col>
                  <Col md={2}>${item.price}</Col>
                  <Col md={3}>
                    <div className="d-flex align-items-center">
                      <Button
                        type="button"
                        variant="light"
                        onClick={() => decreaseQty(item.book, item.qty)}
                        disabled={item.qty === 1}
                      >
                        <i className="fas fa-minus"></i>
                      </Button>
                      <span
                        className="mx-2 text-center"
                        style={{ width: "50px" }}
                      >
                        {item.qty}
                      </span>
                      <Button
                        type="button"
                        variant="light"
                        onClick={() =>
                          increaseQty(item.book, item.qty, item.countInStock)
                        }
                        disabled={item.qty === item.countInStock}
                      >
                        <i className="fas fa-plus"></i>
                      </Button>
                    </div>
                  </Col>
                  <Col md={2}>
                    <Button
                      type="button"
                      variant="light"
                      onClick={() => removeFromCartHandler(item.book)}
                    >
                      <i className="fas fa-trash"></i>
                    </Button>
                  </Col>
                </Row>
                {item.qty === item.countInStock && (
                  <Message variant="danger">
                    Sorry, this product is out of stock.
                  </Message>
                )}
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Col>
      <Col md={4}>
        <Card>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <h2>
                Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)})
                items
              </h2>
              $
              {cartItems
                .reduce((acc, item) => acc + item.qty * item.price, 0)
                .toFixed(2)}
            </ListGroup.Item>
            <ListGroup.Item>
              <Button
                type="button"
                className="btn-block"
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
              >
                Proceed To Checkout
              </Button>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
    </Row>
    </div>
  );
};

export default CartScreen;
