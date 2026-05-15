import React, { Fragment, useRef, useState } from "react";
import BackgroundbannerImage from "../../Assets/Images//Auth/loginbackground.png";

import styles from "../../Styles/Login.module.css";
import { useNavigate } from "react-router-dom";
import AuthImage from "../../Assets/Images/Auth/authenticate.png";
import AuthDecoration from "../../Assets/Images/Auth/auth-decoration.png";
import AuthDecoration2 from "../../Assets/Images/Auth/arrows-icon-001-blue.png";
import { UniversalLogosmall } from "../../Assets/Svgs/Commonsvg";
import universallogo from "../../Assets/Images/Auth/levelsynclogovertical.png";
import {
  COMMON_API_POST_FUNCTION,
  COMMON_API_PUT_FUNCTION,
  loginService,
} from "../../utils/Services/apifunction";
import { jwtDecode } from "jwt-decode";
import { useDispatch } from "react-redux";
import {
  AuthReducer,
  handleIsloggedinreducer,
  handlePermissions,
} from "../../utils/Store/Authentication/AuthSlice";
import { saveToken } from "../../utils/Services/authfunction";
import { toast } from "react-toastify";
import TypingEffect from "./AnimatedText";
import { fORGET_PASSWORD } from "../../utils/Services/apiroutes";
import SpinnerLoader from "../Common/Spinner";
import { load } from "react-cookies";

const Login = () => {
  const [password, setPassword] = useState();
  const userNameRef = useRef();
  const passwordRef = useRef();
  const [userName, setUserName] = useState();
  const [loginscreentab, setloginscreentab] = useState(1);
  const [loading, setloading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const AuthHandle = async (e) => {
    e.preventDefault();
    try {
      setloading(true);
      const data = {
        deviceId: "as",
        deviceName: "sd",
        username: userNameRef?.current?.value,
        password: password,
      };
      let result = await loginService(data);

      if (result?.status === true) {
        setloading(false);

        const decoded = jwtDecode(result?.object?.accessToken);
        localStorage.setItem("AuthName", decoded?.username);
        dispatch(AuthReducer(decoded));
        localStorage?.setItem("Apppermission", decoded?.permission);
        dispatch(handlePermissions(decoded?.permission));
        saveToken(result?.object?.accessToken, decoded?.exp);
        localStorage.setItem("isauthenticatesd", true);
        localStorage.setItem("_authData", result?.object?.refreshToken);
        navigate("/");
      } else {
        toast.error(result?.message);
      }
    } catch (err) {
      setloading(false);

      toast.error(err?.message);
    }
  };

  const resetHandler = async (e) => {
    e.preventDefault();

    try {
      let result = await COMMON_API_PUT_FUNCTION({
        UrlPath: `${fORGET_PASSWORD}?email=${userNameRef?.current?.value}`,
      });

      if (result?.status === true) {
        setloginscreentab(1);
      } else {
        toast.error(result?.message);
      }
    } catch (err) {
      console.error(err, "err line no 94");
      toast.error(err?.message);
    }
  };
  return (
    <Fragment>
      <main className="bg-white c3jt4">
        <div className="flex c4ijw">
          <div className="c52db c3ff8">
            <div className="flex cbz56 cfwm1 chmlm crszu">
              <div className="cy6kd">
                <div className="flex items-center cmgwo clpyc cj3hv ciqso c9r0z">
                  <a className="block">
                    <div
                      style={{
                        backgroundImage: `url(${universallogo})`,

                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",

                        height: "160px",
                        width: "200px",
                      }}
                    ></div>
                  </a>
                </div>
              </div>

              {loginscreentab === 1 ? (
                <div className="ciiqv cofxq c3ff8 c9r0z c0ycj">
                  <h1 className="text-3xl text-[#3942B0] dark:[#3942B0] font-bold crkc7">
                    LEVELSYNC
                  </h1>
                  {/* Form */}
                  <form onSubmit={AuthHandle}>
                    <div className="cxebx">
                      <div>
                        <label
                          className="block text-sm cw92y ci4cg"
                          htmlFor="email"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          className="c03gb c3ff8 w-100imp "
                          type="email"
                          autoFocus
                          // value={userName}
                          // onChange={(e) => setUserName(e.target.value)}
                          ref={userNameRef}
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm cw92y ci4cg"
                          htmlFor="password"
                        >
                          Password
                        </label>
                        <input
                          id="password"
                          className="c03gb c3ff8 w-100imp "
                          type="password"
                          autoComplete="on"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="flex items-center cmgwo cro1p">
                      <div
                        className="mr-1"
                        onClick={() => setloginscreentab(2)}
                      >
                        <a className="text-sm ck3o7 cn69j cursor-pointer">
                          Forgot Password?
                        </a>
                      </div>
                      <button
                        className="btn ml-3 cfeqx default_btn ceqwg cursor-pointer"
                        type="submit"
                        onClick={() => {
                          AuthHandle();
                        }}
                      >
                        {loading && (
                          <SpinnerLoader IsFormButton={true} loading={loading} />
                        )}{" "}
                        Sign In
                      </button>
                    </div>
                  </form>
                  {/* Footer */}
                  <div className="border-slate-200 dark:border-slate-700 c87xd cro1p cc5dk">
                    {/* <div
                      className="text-sm"
                      onClick={() => setloginscreentab(3)}
                    >
                      Don’t you have an account?{" "}
                      <a className="text-indigo-500 cuv1l cdi3j cw92y cursor-pointer">
                        Sign Up
                      </a>
                    </div> */}
                  </div>
                </div>
              ) : loginscreentab === 2 ? (
                <div className="ciiqv cofxq c3ff8 c9r0z c0ycj">
                  <h1 className="text-3xl text-[#3942B0] dark:[#3942B0] font-bold crkc7">
                    Reset your Password
                  </h1>
                  {/* Form */}
                  <form onSubmit={resetHandler}>
                    <div className="cxebx">
                      <div>
                        <label
                          className="block text-sm cw92y ci4cg"
                          htmlFor="email"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          className="c03gb c3ff8 w-100imp "
                          type="email"
                          ref={userNameRef}
                        />
                      </div>
                    </div>
                    <div className="flex justify_end_imp items-center cmgwo cro1p justify-end">
                      <button
                        className="btn ml-3 cfeqx default_btn ceqwg cursor-pointer"
                        type="submit"
                      >
                        Send Reset Link
                      </button>
                    </div>
                  </form>
                  {/* Footer */}
                </div>
              ) : (
                <div className="ciiqv cofxq c3ff8 c9r0z c0ycj">
                  <h1 className="text-3xl text-[#3942B0] dark:[#3942B0] font-bold crkc7">
                    Create your Account ✨
                  </h1>
                  {/* Form */}
                  <form>
                    <div className="cxebx">
                      <div>
                        <label
                          className="block text-sm cw92y ci4cg"
                          htmlFor="email"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          className="c03gb c3ff8 w-100imp "
                          type="email"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm cw92y ci4cg"
                          htmlFor="email"
                        >
                          Full Name
                        </label>
                        <input
                          id="email"
                          className="c03gb c3ff8 w-100imp "
                          type="email"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm cw92y ci4cg"
                          htmlFor="email"
                        >
                          Your Role
                        </label>
                        <input
                          id="email"
                          className="c03gb c3ff8 w-100imp "
                          type="email"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label
                          className="block text-sm cw92y ci4cg"
                          htmlFor="email"
                        >
                          Password
                        </label>
                        <input
                          id="email"
                          className="c03gb c3ff8 w-100imp "
                          type="email"
                          ref={passwordRef}
                        />
                      </div>
                    </div>
                    <div className="flex  items-center cmgwo cro1p">
                      <div className="mr-1">
                        <input type="checkbox" className="mr-2 " mt-2 />
                        <a className="text-sm ck3o7 cn69j cursor-pointer">
                          Email me about product news.
                        </a>
                      </div>
                      <a className="btn ml-3 cfeqx default_btn ceqwg cursor-pointer">
                        Sign up
                      </a>
                    </div>
                  </form>
                  {/* Footer */}
                </div>
              )}
            </div>
          </div>

          <div
            className="hiddenvalue c52db c108j csmh2 csp9v cke32 cvqv9 relative"
            aria-hidden="true"
          >
            <div
              className=""
              style={{
                backgroundImage: `url(${AuthImage})`,

                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                width: "50vw",
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                // transform: "scaleX(-1)",
              }}
            >
              {" "}
              <div className="absolute  text-white left-10">
                <TypingEffect />
              </div>
            </div>
          </div>
        </div>
      </main>
    </Fragment>
  );
};

export default Login;
