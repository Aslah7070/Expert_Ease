import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Toaster } from "react-hot-toast";
  import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
function App() {


const queryClient = new QueryClient();
  return (
    <>
      <BrowserRouter>


  <QueryClientProvider client={queryClient}>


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
          </QueryClientProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
