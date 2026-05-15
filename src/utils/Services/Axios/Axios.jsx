// import { Server500Handler, refreshTokenApi } from "../Api/Services";
// import { toast } from "react-toastify";
import axios from "axios";
import { getToken, removeToken, saveToken } from "../authfunction";
import { REFRESHTOKEN } from "../apiroutes";
const Axios = axios.create();

// Throttle the display of 500 error toast
let isServerErrorToastDisplayed = false;

Axios.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      return config;
    } else {
      return config;
    }
  },
  (Err) => {
    return Promise.reject(Err);
  }
);

Axios.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error) {
    const originalRequest = error.config;
    const AuthData = localStorage.getItem("_authData");
    if (error.response) {
      // Catching axios errors
      if (error.response) {
        //catches if the session ended!
        if (error.response && error.response.status === 401) {
          // old
          originalRequest._retry = true;
          const Maker = {
            refreshToken: AuthData,
          };
          const response = await axios.post(REFRESHTOKEN, Maker);

          if (response.status === 200) {
            saveToken(
              result2?.data?.object?.accessToken,
              result2?.data?.object?.expiryTime
            );
            axios.defaults.headers.common[
              "Authorization"
            ] = `Bearer ${result2?.data?.object?.accessToken}`;
            window.localStorage.setItem(
              "access_token",
              result2?.data?.object?.accessToken
            );
            window.localStorage.setItem(
              "accessTokenValidity",
              result2?.data?.object?.expiryTime
            );
            window.localStorage.setItem(
              "refreshToken",
              result2?.data?.object?.refreshToken
            );
          }
          if (response.data.httpStatus.includes("FORBIDDEN")) {
            localStorage.removeItem("token");
            localStorage.clear();
            // window.location.replace("/login");

            // window.location.href = window.location.origin + "/login";
          }

          return axios(originalRequest);
        }
      }
    }
    return Promise.reject(error);
  }
);
// Axios.interceptors.response.use(
//   (res) => {

//     return res;
//   },
//   async (Err) => {
//     const originalRequest = Err.config;
//     if (Err.response && Err.response.status === 401) {
//       originalRequest._retry = true;
//       const AuthData = localStorage.getItem("_authData");
//       const Maker = {
//         refreshToken: AuthData,
//       };
//       const result2 = await axios.post(REFRESHTOKEN, Maker);
//       saveToken(result2?.data?.object?.accessToken, result2?.data?.object?.expiryTime);
//       localStorage.setItem("_cengage_token_", result2?.data?.object?.accessToken);
//       localStorage.setItem("_authData", result2?.data?.object?.refreshToken)
//     }
//     if (Err.response && Err.response.status === 403) {
//       removeToken();
//       localStorage.clear();
//       window.location.href = window.location.origin + "/login";
//     }
//     if (Err?.response && Err?.response?.status === 500) {
//       if (!isServerErrorToastDisplayed) {
//         isServerErrorToastDisplayed = true;
//         toast.error("Internal Server Error");
//         // Server500Handler();
//         setTimeout(() => {
//           isServerErrorToastDisplayed = false;
//         }, 5000); // Throttle duration, adjust as needed
//       }
//     }
//     return Promise.reject(Err);
//   }
// );

export const handelError = (Err) => {
  let errMsg = "Something Went Wrong";
  if (Err && Err.message) errMsg = Err.message;
  return {
    error: true,
    message: errMsg,
  };
};

export const GETDATA = async (url, params, header) => {
  try {
    const response = await Axios.get(url, {
      headers: header || { "Content-Type": "application/json" },
      params: params,
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    console.error(err);
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const POSTDATA = async (url, data, header) => {
  try {
    const response = await Axios.post(url, data, {
      headers: header || { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const DELETEDATA = async (url, params, header) => {
  try {
    const response = await Axios.delete(`${url}`, {
      headers: header || { "Content-Type": "application/json" },
      params: params,
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const UPDATEDATA = async (url, data, header) => {
  try {
    const response = await Axios.put(url, data, {
      headers: header || { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export default Axios;
