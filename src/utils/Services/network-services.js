import axios from "axios";
import { REFRESHTOKEN } from "./apiroutes";

const NetworkServices = () => {
  // Add a request interceptor
  axios.interceptors.request.use(
    (config) => {
      if (config.url !== "/refresh-token" && config.url !== "/login") {
        const access = localStorage.getItem("_cengage_token_");

        if (access) {
          config.headers["Authorization"] = "Bearer " + access;
        }
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  axios.interceptors.response.use(
    function (response) {
      return response;
    },
    async function (error) {
      const originalRequest = error.config;
      const refresh = localStorage.getItem("_authData");

      if (
        error.response &&
        error.request.responseURL !== "https://api.clisams.in/api/login"
      ) {
        // Catching axios errors
        if (error.response.status === 401) {
          // old
          originalRequest._retry = true;
          const Maker = {
            refreshToken: refresh,
          };

          try {
            const response = await axios.post(REFRESHTOKEN, Maker);

            if (response.status === 201) {
              axios.defaults.headers.common[
                "Authorization"
              ] = `Bearer ${response?.data?.object?.accessToken}`;
              window.localStorage.setItem(
                "_cengage_token_",
                response?.data?.object?.accessToken
              );
              window.localStorage.setItem(
                "_authData",
                response?.data?.object?.refreshToken
              );

              // Retry the original request with the new access token
              return axios(originalRequest);
            }
          } catch (refreshError) {
            if (
              refreshError?.response?.data?.message ===
              "Refresh Token Is Not Available Create A New Refresh Token !!"
            ) {
              localStorage.clear();
              // window.location.replace("/login");
            } else {
              console.log(refreshError);
            }
          }
        }
      }
      return Promise.reject(error);
    }
  );
};

export default NetworkServices;
