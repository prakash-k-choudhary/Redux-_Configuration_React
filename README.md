# Redux Configuration in React (Vite + Tailwind CSS)

A minimal, high-performance starter template demonstrating the foundational configuration of **Redux Toolkit** and **Tailwind CSS** inside a **React** application built with **Vite**. 

This project implements a clean architecture pattern for global state management featuring a simple global counter slice.

---

## 🚀 Features

*   **⚡ React + Vite:** Fast Hot Module Replacement (HMR) and optimized build setup.
*   **📦 Redux Toolkit:** Clean global state management utilizing modern slice and hook patterns (`useSelector`, `useDispatch`).
*   **🎨 Tailwind CSS:** Utility-first CSS framework configured for modern UI design.
*   **🧹 ESLint Integration:** Pre-configured linting rules for maintaining code quality.

---

## 📂 Project Structure

The project decouples global state configuration from components to maintain scalability:

```text
├── public/
├── redux/
│   ├── features/
│   │   └── counterSlice.js    # Defines initial state, Redux actions, and reducers
│   └── store.js               # Global Redux store configuration
├── src/
│   ├── App.jsx                # Main application view consuming the Redux state
│   ├── main.jsx               # Entry point setting up the Red
