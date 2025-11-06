import axios from "axios";


import {
  CART_ADD_ITEM,
  CART_CLEAR_ITEMS,
  CART_REMOVE_ITEM,
  CART_RESET,
  CART_SAVE_PAYMENT_METHOD,
  CART_SAVE_SHIPPING_ADDRESS,
  CART_UPDATE_QUANTITY,
} from "../constant/cartConstant";
import { USER_LOGOUT } from "../constant/userConstant";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8080";
  
  export const addToCart = (id, qty) => async (dispatch, getState) => {
  const { data } = await axios.get(`${API_BASE_URL}/api/books/${id}`);

  dispatch({
    type: CART_ADD_ITEM,
    payload: {
      book: data._id,
      name: data.title,
      image: data.cover_image,
      price: data.price,
      countInStock: data.Stock,
      qty: Number(qty),
    },
  });

  localStorage.setItem("cartItems", JSON.stringify(getState().cart.cartItems));
};

export const removeFromCart = (id) => (dispatch, getState) => {
  dispatch({
    type: CART_REMOVE_ITEM,
    payload: id,
  });

  localStorage.setItem("cartItems", JSON.stringify(getState().cart.cartItems));
};

export const updateCartQuantity = (id, qty) => (dispatch, getState) => {
  dispatch({
    type: CART_UPDATE_QUANTITY,
    payload: { id, qty: Number(qty) },
  });

  const updatedCartItems = getState().cart.cartItems.map((item) =>
    item.book === id ? { ...item, qty: Number(qty) } : item
  );
  localStorage.setItem("cartItems", JSON.stringify(updatedCartItems));
};

export const saveShippingAddress = (data) => (dispatch) => {
  dispatch({ type: CART_SAVE_SHIPPING_ADDRESS, payload: data });
  localStorage.setItem("shippingAddress", JSON.stringify(data));
};

export const savePaymentMethod = (data) => (dispatch) => {
  dispatch({
    type: CART_SAVE_PAYMENT_METHOD,
    payload: data,
  });
  localStorage.setItem("paymentMethod", JSON.stringify(data));
};

export const getCartItems = () => async (dispatch, getState) => {
  const {
    userLogin: { userInfo },
  } = getState();
  const config = {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${userInfo.token}`,
    },
  };

  const { data } = await axios.get(`${API_BASE_URL}/api/cart/mycart`, config);

  dispatch({ type: CART_ADD_ITEM, payload: data });
};

export const logoutCartClear = () => async (dispatch) => {
  dispatch({ type: CART_RESET });
  localStorage.removeItem("cartItems");
};
