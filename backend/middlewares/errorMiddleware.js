// errorMiddleware.js

const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode ? res.statusCode : 500; // Set default status code to 500

  switch (err.name) {
    case 'ValidationError':
      statusCode = 400;
      break;
    case 'UnauthorizedError':
      statusCode = 401;
      break;
    case 'NotFoundError':
      statusCode = 404;
      break;
    default:
      statusCode = 500;
      break;
  }

  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { errorHandler };
