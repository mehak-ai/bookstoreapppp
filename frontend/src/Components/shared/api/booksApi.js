import axios from 'axios';

const searchBooks = (searchTerm) => {
  return axios.get(`/api/books?q=${searchTerm}`)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw error;
    });
};

export default searchBooks;