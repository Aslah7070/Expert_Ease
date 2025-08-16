import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Toaster } from "react-hot-toast";
import NavBar from "./components/landingPage/NavBar";
import Footer from "./components/landingPage/Footer";

function App() {
  return (
    <>
      <BrowserRouter>
       <NavBar/>
        <AppRoutes />
        
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
        
        <Toaster position="top-right" />
        <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App;
