# 📚 Bookstore App

A full-stack **Bookstore Application** built using the **MERN Stack** (MongoDB, Express.js, React, Node.js).
This application allows users to view, add, update, and delete books from a digital inventory.

🔗 **Live App:**
[https://bookstoreapppp.vercel.app/](https://bookstoreapppp.vercel.app/)

---

## 📌 Description

This project is a web-based inventory management system for a bookstore. It demonstrates full **CRUD (Create, Read, Update, Delete)** operations, separating the frontend and backend logic for better scalability and maintainability.

---

## 🚀 Features

* **Add Books:** Users can add new books with details like Title, Author, and Publish Year.
* **View Library:** Display a comprehensive list of all available books in the database.
* **Update Details:** Edit existing book information.
* **Remove Books:** Delete books from the inventory.
* **Responsive Design:** User-friendly interface built with React.
* **REST API:** Backend API endpoints handling data requests.

---

## 🛠 Tech Stack

### **Frontend**
* **React.js**: For building the user interface.
* **Tailwind CSS** (assumed, or CSS3): For styling.
* **Vite**: Build tool for faster development.
* **Axios**: For making HTTP requests to the backend.

### **Backend**
* **Node.js**: Runtime environment.
* **Express.js**: Web framework for handling routes.
* **MongoDB**: NoSQL database for storing book data.
* **Mongoose**: ODM library for MongoDB interaction.

---

## 📂 Project Structure

```text
bookstoreapppp/
├── backend/                # Node.js & Express Server
│   ├── models/             # Mongoose Models (Book Schema)
│   ├── routes/             # API Routes
│   ├── index.js            # Server Entry Point
│   └── package.json        # Backend Dependencies
│
├── frontend/               # React Application
│   ├── src/                # React Components & Pages
│   ├── public/             # Static Assets
│   └── package.json        # Frontend Dependencies
│
└── README.md               # Project Documentation

```

---

## ⚙️ Installation & Run Locally

Follow these steps to run the project locally on your machine.

### 1️⃣ Clone the Repository

```bash
git clone [https://github.com/mehak-ai/bookstoreapppp.git](https://github.com/mehak-ai/bookstoreapppp.git)
cd bookstoreapppp

```

### 2️⃣ Backend Setup

Navigate to the backend folder and install dependencies:

```bash
cd backend
npm install

```

Create a `.env` file in the `backend` directory and add your MongoDB connection string:

```env
PORT=5555
MONGODB_URL=your_mongodb_connection_string_here

```

Start the server:

```bash
npm start

```

*The server will run on `http://localhost:5555*`

### 3️⃣ Frontend Setup

Open a new terminal, navigate to the frontend folder, and install dependencies:

```bash
cd frontend
npm install

```

Start the React app:

```bash
npm run dev

```

*The app will run on `http://localhost:5173` (or similar)*

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/books` | Get all books |
| `GET` | `/books/:id` | Get a single book by ID |
| `POST` | `/books` | Add a new book |
| `PUT` | `/books/:id` | Update a book's details |
| `DELETE` | `/books/:id` | Delete a book |


```

```
