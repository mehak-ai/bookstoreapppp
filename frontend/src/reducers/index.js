import { combineReducers } from "redux";
import { bookListReducer, bookDetailsReducer } from "./productReducer";
import { cartReducer } from "./cartReducer";
import {
  userReducer,
  userRegisterReducer,
  userDetailsReducer,
  userUpdateProfileReducer,
} from "./userReducer";
import { orderCreateReducer, orderDetailsReducer, orderPayReducer, orderListReducer } from "./orderReducer";

const rootReducer = combineReducers({
  productList: bookListReducer,
  bookDetails: bookDetailsReducer,
  cart: cartReducer,
  userLogin: userReducer,
  userRegister: userRegisterReducer,
  userDetails: userDetailsReducer,
  userUpdate: userUpdateProfileReducer,
  orderCreate: orderCreateReducer,
  orderDetails: orderDetailsReducer,
  orderPay: orderPayReducer,
  orderListMy: orderListReducer,
  // other reducers
});

export default rootReducer;
