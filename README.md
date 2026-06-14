# 🛒 Product Cart & Customer Review Management System

A simple full-stack web application that displays a product page and allows users to create, view, update, and delete customer reviews.

This project is built using:

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express.js
- Data Storage: JSON File
- API Communication: Fetch API
- Cross-Origin Support: CORS

---

## 📌 Project Overview

The Product Cart & Customer Review Management System is a lightweight web application that demonstrates CRUD (Create, Read, Update, Delete) operations using a REST API.

The application displays a product with its details and provides a customer review section where users can:

- Add reviews
- View reviews
- Edit existing reviews
- Delete reviews

All reviews are stored locally inside a JSON file, making it suitable for learning full-stack web development concepts.

---

## ✨ Features

### Product Display
- Product image
- Product name
- Product price
- Product description
- Add to Cart button (UI only)

### Review Management
- Add new review
- View all reviews
- Edit existing review
- Delete review
- Real-time updates using Fetch API

### Backend API
- RESTful API architecture
- JSON-based storage
- Express.js server
- CORS enabled

---

## 🏗️ Project Structure

```text
product-cart/
│
├── index1.html          # Main frontend page
├── style2.css           # Styling file
├── script1.js           # Frontend JavaScript logic
├── server.js            # Express backend server
├── reviews.json         # Local database
├── package.json         # Project metadata
└── package-lock.json    # Dependency lock file
🛠️ Technologies Used
Technology	Purpose
HTML5	Page Structure
CSS3	Styling & Layout
JavaScript	Client-side Logic
Node.js	Runtime Environment
Express.js	Backend Framework
CORS	Cross-Origin Requests
JSON	Data Storage
🚀 Installation & Setup
1. Clone the Repository
git clone https://github.com/yourusername/product-cart.git
2. Navigate to Project Folder
cd product-cart
3. Install Dependencies
npm install
4. Start Backend Server
node server.js

Expected Output:

Server running on port 5000
5. Launch Frontend

Open:

index1.html

in your browser

OR

Use VS Code Live Server extension.

📡 API Endpoints
Get All Reviews
GET /reviews

Response:

[
  {
    "id": 123456,
    "name": "John",
    "message": "Great Product"
  }
]
Create Review
POST /reviews

Request:

{
  "name": "John",
  "message": "Excellent Product"
}
Update Review
PUT /reviews/:id

Request:

{
  "name": "John",
  "message": "Updated Review"
}
Delete Review
DELETE /reviews/:id

Response:

{
  "message": "Review deleted"
}
🔄 Application Workflow
User opens the product page.
Frontend requests reviews from the backend.
Reviews are displayed dynamically.
User submits a review.
Frontend sends data to Express API.
Backend stores data in reviews.json.
Updated reviews are fetched and displayed.
📷 User Interface Components
Product Section
Product Image
Product Name
Product Price
Product Description
Add To Cart Button
Review Section
Name Input
Review Textarea
Submit Button
Edit Button
Delete Button
🎯 Learning Objectives

This project helps beginners understand:

REST API Development
CRUD Operations
Express.js Fundamentals
File Handling with Node.js
Frontend-Backend Communication
JavaScript Fetch API
JSON Data Management
⚠️ Current Limitations
No database integration
No authentication system
No form validation beyond basic checks
Add-to-Cart button is UI only
Reviews are stored locally in a JSON file
🚀 Future Improvements
User Authentication
MongoDB Integration
Product Catalog Management
Shopping Cart Functionality
Rating System (⭐)
Search & Filter Reviews
Responsive Mobile Design
Admin Dashboard
Cloud Deployment
📚 Dependencies
{
  "cors": "^2.8.6",
  "express": "^5.2.1"
}

Install with:

npm install express cors
👨‍💻 Author

Developed as a Full-Stack Web Development Learning Project using HTML, CSS, JavaScript, Node.js, and Express.js.

📄 License

This project is licensed under the ISC License.


### Quick Project Assessment 📊

**Difficulty:** Beginner–Intermediate

**Concepts Demonstrated:**
- ✅ Frontend & Backend Integration
- ✅ CRUD Operations
- ✅ REST APIs
- ✅ JSON File Storage
- ✅ DOM Manipulation
- ✅ Async JavaScript (Fetch API)

**Suggested GitHub Repository Name:**
- `product-review-management-system`
- `product-cart-review-app`
- `express-review-crud-app`
- `fullstack-product-review-system`

One improvement before publishing: rename files to more professional names:

```text
index1.html  → index.html
script1.js   → script.js
style2.css   → style.css
