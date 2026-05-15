import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import ThemeProvider from "./utils/ThemeContext";
import App from "./App";
import { Provider } from "react-redux";
import store from "./utils/Store/store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NetworkServices from "./utils/Services/network-services";
NetworkServices();
ReactDOM.createRoot(document.getElementById("root")).render(
    <Provider store={store}>
      <Router>
        <ThemeProvider>
          <App />
          <ToastContainer
            pauseOnFocusLoss
            pauseOnHover
            closeOnClick
            limit={4}
            autoClose="1500"
          />
        </ThemeProvider>
      </Router>
    </Provider>
);
