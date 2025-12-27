import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "../public/styles/globals.css";
import { ToastContainer } from "react-toastify";
import GeneralLayout from "./layout/GeneralLayout";
import HomePage from "./pages/index";
import BusinessPage from "./pages/business"

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <Routes>
          <Route element={<GeneralLayout/>}>
          <Route path="/" element={<HomePage />}/>
          <Route path="/business" element={<BusinessPage />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
