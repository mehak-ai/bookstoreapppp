// const initialState = {
//   products: [],
//   loading: false,
//   error: null,
// };

// const productReducer = (state = initialState, action) => {
//   switch (action.type) {
//     case 'PRODUCT_LIST_REQUEST':
//       return { ...state, loading: true };
//     case 'PRODUCT_LIST_SUCCESS':
//       return { ...state, loading: false, products: action.payload };
//     case 'PRODUCT_LIST_FAIL':
//       return { ...state, loading: false, error: action.payload };
//     default:
//       return state;
//   }
// };

// export default productReducer;

// const initialState = {
//   products: [],
//   loading: false,
//   error: null,
// };

import {
  BOOK_LIST_REQUEST,
  BOOK_LIST_SUCCESS,
  BOOK_LIST_FAIL,
  BOOK_DETAILS_REQUEST,
  BOOK_DETAILS_SUCCESS,
  BOOK_DETAILS_FAIL
} from "../constant/bookConstant";

export const bookListReducer = (state = { books: [] }, action) => {
  switch (action.type) {
    case BOOK_LIST_REQUEST:
      return { loading: true, books: [] };
    case BOOK_LIST_SUCCESS:
      return { loading: false, books: action.payload };
    case BOOK_LIST_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};


export const bookDetailsReducer = (state = { books: {reviews:[]} }, action) => {
  switch (action.type) {
    case BOOK_DETAILS_REQUEST:
      return { loading: true, ...state };
    case BOOK_DETAILS_SUCCESS:
      return { loading: false, book: action.payload };
    case BOOK_DETAILS_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export default bookListReducer;
