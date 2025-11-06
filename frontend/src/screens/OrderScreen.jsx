import React, { useEffect, useState } from "react";
import { PayPalButtons, PayPalScriptProvider, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { ORDER_PAY_RESET } from "../constant/orderConstant";
import { Row, Col, ListGroup, Image, Card, Button } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getOrderDetails, payOrder } from "../actions/orderAction";
import Message from "../Components/shared/Message";
import Loader from "../Components/shared/loader";
import axios from "axios";
import pdfMake from "pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8080";

const initialOptions = {
  "client-id":
    "ASGIAVmeIY0K6XEY52oExqJO5SKZ60Vvsn_5bGzMxL-YOVZsOs6kmqljiN8PBoEQoNF12qMe-BMbr3yX",
  currency: "USD",
  intent: "capture",
};

const OrderScreen = () => {
  const { id: orderId } = useParams();
  const [sdkReady, setSdkReady] = useState(false);
  const dispatch = useDispatch();

  const orderPay = useSelector((state) => state.orderPay);
  const { loading: loadingPay, success: successPay } = orderPay;

  const orderDetails = useSelector((state) => state.orderDetails);
  const { loading, error, order } = orderDetails;

  const addDecimal = (num) => (Math.round(num * 100) / 100).toFixed(2);

  const itemsPrice =
    order && order.orderItems
      ? addDecimal(
          order.orderItems.reduce((acc, item) => acc + item.price * item.qty, 0)
        )
      : 0;
  const shippingPrice = addDecimal(itemsPrice > 500 ? 0 : 50);
  const taxPrice = addDecimal(Number((0.15 * itemsPrice).toFixed(2)));
  const totalPrice =
    Number(itemsPrice) + Number(shippingPrice) + Number(taxPrice);

  useEffect(() => {
    const addPaypalScript = async () => {
      const { data: clientId } = await axios.get(`${API_BASE_URL}/api/config/paypal`);
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=USD`;
      script.async = true;

      script.onload = () => {
        setSdkReady(true);
      };
      document.body.appendChild(script);
    };

    if (!order || successPay) {
      dispatch(getOrderDetails(orderId));
      dispatch({ type: ORDER_PAY_RESET });
    } else if (!order.isPaid) {
      if (!window.paypal) {
        addPaypalScript();
      } else {
        setSdkReady(true);
      }
    }
  }, [dispatch, orderId, order, successPay]);

  const successPaymentHandler = (paymentResult) => {
    console.log(paymentResult);
    dispatch(payOrder(orderId, paymentResult));
  };

  const generateInvoice = () => {
    pdfMake.vfs = pdfFonts.pdfMake.vfs;

    const watermark = { text: 'E-BOOK STORE', color: 'gray', opacity: 0.3, bold: true, italics: false };

    const docDefinition = {
      watermark: watermark,
      content: [
        {
          text: "INVOICE",
          fontSize: 24,
          bold: true,
          margin: [0, 20, 0, 20],
        },
        {
          text: `Order ID: ${order._id}`,
          fontSize: 18,
          margin: [0, 10, 0, 10],
        },
        {
          text: `Date: ${new Date().toLocaleDateString()}`,
          fontSize: 18,
          margin: [0, 10, 0, 10],
        },
        {
          text: "Billing Information:",
          fontSize: 18,
          bold: true,
          margin: [0, 20, 0, 10],
        },
        {
          text: `Name: ${order.user.name}`,
          fontSize: 16,
          margin: [0, 10, 0, 10],
        },
        {
          text: `Email: ${order.user.email}`,
          fontSize: 16,
          margin: [0, 10, 0, 10],
        },
        {
          text: `Address: ${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.postalCode}, ${order.shippingAddress.country}`,
          fontSize: 16,
          margin: [0, 10, 0, 10],
        },
        {
          text: "Order Summary:",
          fontSize: 18,
          bold: true,
          margin: [0, 20, 0, 10],
        },
        {
          table: {
            body: [
              ["Item", "Quantity", "Price", "Total"],
              ...order.orderItems.map((item) => [
                item.name,
                item.qty,
                `$${item.price}`,
                `$${item.qty * item.price}`,
              ]),
              ["", "", "Subtotal", `$${itemsPrice}`],
              ["", "", "Shipping", `$${shippingPrice}`],
              ["", "", "Tax", `$${taxPrice}`],
              ["", "", "Total", `$${totalPrice}`],
            ],
          },
          margin: [0, 10, 0, 10],
        },
        {
          text: `Payment Status: ${order.isPaid ? "Paid" : "Not Paid"}`,
          fontSize: 18,
          bold: true,
          margin: [0, 20, 0, 10],
        },
        {
          text: "Thank you for your business!",
          fontSize: 18,
          margin: [0, 20, 0, 10],
        },
        {
          text: "Sincerely,",
          fontSize: 18,
          margin: [0, 20, 0, 10],
        },
        {
          text: "John Doe, Owner",
          fontSize: 18,
          margin: [0, 10, 0, 10],
        },
      ],
      styles: {
        default: {
          fontSize: 16,
        },
        header: {
          fontSize: 24,
          bold: true,
        },
        subheader: {
          fontSize: 18,
          bold: true,
        },
      },
    };

    pdfMake.createPdf(docDefinition).download(`Invoice_${order._id}.pdf`);
  };

  return loading ? (
    <Loader />
  ) : error ? (
    <Message variant="danger">{error}</Message>
  ) : (
    <>
      <h2>Order {order._id}</h2>
      <Row>
        <Col md={8}>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <h2>Shipping Address</h2>
              <p>
                <strong>Name:</strong> {order.user.name}
              </p>
              <p>
                <strong>Email:</strong> {order.user.email}
              </p>
              <p>
                <strong>Address:</strong> {order.shippingAddress.address},{" "}
                {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                , {order.shippingAddress.country}
              </p>
              {order.isDelivered ? (
                <Message variant="success">
                  <strong>Delivered on:</strong> {order.deliveredAt}
                </Message>
              ) : (
                <Message variant="danger">Not Delivered</Message>
              )}
            </ListGroup.Item>
            <ListGroup.Item>
              <h2>Payment Method</h2>
              <p>
                <strong>Method:</strong> {order.paymentMethod}
              </p>
              {order.isPaid ? (
                <Message variant="success">
                  <strong>Paid on:</strong> {order.paidAt}
                </Message>
              ) : (
                <Message variant="danger">Not Paid</Message>
              )}
            </ListGroup.Item>
            <ListGroup.Item>
              <h2>Order Items</h2>
              {order.orderItems && order.orderItems.length === 0 ? (
                <Message>Your cart is empty</Message>
              ) : (
                <ListGroup variant="flush">
                  {order.orderItems.map((item, index) => (
                    <ListGroup.Item key={index}>
                      <Row>
                        <Col md={1}>
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt={item.name}
                              fluid
                              rounded
                            />
                          ) : (
                            <Image
                              src="https://via.placeholder.com/150"
                              alt={item.name}
                              fluid
                              rounded
                            />
                          )}
                        </Col>
                        <Col>
                          <Link to={`/product/${item.product}`}>
                            {item.name}
                          </Link>
                        </Col>
                        <Col md={4}>
                          {item.qty} x ${item.price} = ${item.qty * item.price}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>
          </ListGroup>
        </Col>
        <Col md={4}>
          <Card>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <h2>Order Summary</h2>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Items</Col>
                  <Col>${itemsPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Shipping</Col>
                  <Col>${shippingPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Tax</Col>
                  <Col>${taxPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Total</Col>
                  <Col>${totalPrice}</Col>
                </Row>
              </ListGroup.Item>
              {!order.isPaid && (
                <ListGroup.Item>
                  {loadingPay && <Loader />}
                  {!sdkReady ? (
                    <Loader />
                  ) : (
                    <PayPalButtons
                      createOrder={(data, actions) => {
                        return actions.order.create({
                          purchase_units: [
                            {
                              amount: {
                                value: totalPrice,
                              },
                            },
                          ],
                        });
                      }}
                      onApprove={(data, actions) => {
                        return actions.order.capture().then((details) => {
                          successPaymentHandler(details);
                        });
                      }}
                    />
                  )}
                </ListGroup.Item>
              )}
              {order.isPaid && (
                <ListGroup.Item>
                  <Button onClick={generateInvoice} variant="primary">
                    Download Invoice
                  </Button>
                </ListGroup.Item>
              )}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  );
};

const WrappedOrderScreen = () => {
  return (
    <PayPalScriptProvider options={initialOptions}>
      <OrderScreen />
    </PayPalScriptProvider>
  );
};

export default WrappedOrderScreen;
