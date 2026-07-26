import { useState } from "react";
import "./App.css";
import "./index.css";
import "react-toastify/dist/ReactToastify.css";

import { ToastContainer } from "react-toastify";

import Header from "./components/Header";
import ThemeToggle from "./components/ThemeToggle";
import Counter from "./components/Counter";
import UserForm from "./components/UserForm";
import Footer from "./components/Footer";
import ConfirmModal from "./components/ConfirmModal";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  const [count, setCount] = useState(0);

  const [showModal, setShowModal] = useState(false);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const resetCounter = () => {
    setShowModal(true);
  };

  const confirmReset = () => {
    setCount(0);
    setShowModal(false);
  };

  const cancelReset = () => {
    setShowModal(false);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>

      <ToastContainer
        position="top-right"
        autoClose={2500}
      />

      <Header />

      <ThemeToggle
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="main-container">

        <Counter
          count={count}
          increase={increase}
          decrease={decrease}
          reset={resetCounter}
        />

        <UserForm />

      </div>

      <Footer />

      {showModal && (
        <ConfirmModal
          onConfirm={confirmReset}
          onCancel={cancelReset}
        />
      )}

    </div>
  );
}

export default App;