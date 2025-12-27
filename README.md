# 🍔 FoodieHub

FoodieHub is a modern, responsive food ordering web application built with **React** and **Vite**. It provides a seamless user experience for browsing food menus, managing a shopping cart, and securely authenticated orders.

## 🌐 Live Demo
Check out the live application here: [FoodieHub Live](https://stalwart-kitten-432765.netlify.app)

## ✨ Features

- **📂 Category Browsing**: Filter food items by categories (All, Lunch, Breakfast, Dinner, Snacks).
- **🔍 Smart Search**: Real-time search functionality to find your favorite dishes instantly.
- **🛒 Dynamic Shopping Cart**: 
  - Add items to the cart.
  - Increment/Decrement quantities.
  - Remove items.
  - Automatic calculation of Subtotal, Taxes, and Delivery Fees.
- **🔐 Secure Authentication**: Integrated with **Clerk** for secure Sign In, Sign Up, and User Management.
- **📱 Fully Responsive**: Optimized for Desktops, Tablets, and Mobile devices using **Tailwind CSS**.
- **🔔 Interactive Notifications**: Instant feedback using **React Toastify** for actions like adding to cart.

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Authentication**: [Clerk](https://clerk.com/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Notifications**: [React Toastify](https://fkhadra.github.io/react-toastify/)

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Intership project/Frontend"
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env` file in the root directory and add your Clerk Publishable Key:
   ```env
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   The app will typically be available at `http://localhost:5173`.

## 📂 Project Structure

```
src/
├── components/      # Reusable UI components (Card, Nav, etc.)
├── context/         # React Context API files (UserContext)
├── pages/           # Application Pages (Home.jsx)
├── redux/           # Redux Store and Slices (cartSlice, store)
├── App.jsx          # Main App Component & Routing
├── main.jsx         # Entry point & Provider setups
├── food.js          # Mock data for food items
└── index.css        # Global styles & Tailwind directives
```

### live demo
https://stalwart-kitten-432765.netlify.app



