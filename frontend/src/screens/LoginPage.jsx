// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { Form, Button, Row, Col } from "react-bootstrap";
// import { useDispatch, useSelector } from "react-redux";
// import Message from "../Components/shared/Message";
// import Loader from "../Components/shared/loader";
// import { login } from "../actions/userAction";
// import FormContainer from "../Components/shared/FormContainer";

// const LoginPage = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const location = useLocation();
//   const navigate = useNavigate();

//   const redirect = location.search ? location.search.split("=")[1] : "/";

//   const dispatch = useDispatch();

//   // Get userLogin state from Redux store
//   const userLogin = useSelector((state) => state.userLogin);
//   const { loading, error, userInfo } = userLogin;

//   useEffect(() => {
//     // Redirect if userInfo is available
//     if (userInfo) {
//       console.log('User info found, redirecting...');
//       navigate(redirect);
//     }
//   }, [userInfo, redirect, navigate]);

//   const submitHandler = (e) => {
//     e.preventDefault();
//     console.log('Submitting login:', email, password);
//     dispatch(login(email, password));
//   };

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../actions/userAction";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Row, Col } from "react-bootstrap";
import FormContainer from "../Components/shared/FormContainer";
import Message from "../Components/shared/Message";
import Loader from "../Components/shared/loader";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Access loading and error states from Redux store
  const { loading, error } = useSelector((state) => state.userLogin);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login(email, password));
  };

  // Redirect if user is already logged in
  const { userInfo } = useSelector((state) => state.userLogin);
  if (userInfo) {
    navigate("/");
  }

  return (
    <FormContainer>
      <h1>Sign In</h1>
      {error && <Message variant="danger">{error}</Message>}
      {loading && <Loader />}
      <Form onSubmit={submitHandler}>
        <Form.Group controlId="email">
          <Form.Label>Email Address</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></Form.Control>
        </Form.Group>
        <Form.Group controlId="password" className="mt-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></Form.Control>
        </Form.Group>
        <Button type="submit" variant="primary" className="mt-3">
          Sign In
        </Button>
      </Form>
      <Row className="py-3">
        <Col>
          New Customer? <Link to="/register">Register</Link>
        </Col>
      </Row>
    </FormContainer>
  );
};

export default LoginPage;

