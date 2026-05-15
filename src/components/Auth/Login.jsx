import React, { Fragment, useRef, useState } from "react";

import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

import AuthImage from "../../Assets/Images/Auth/authenticate.png";
import universallogo from "../../Assets/Images/Auth/levelsynclogovertical.png";

import {
  AuthReducer,
  handleIsloggedinreducer,
  handlePermissions,
} from "../../utils/Store/Authentication/AuthSlice";

import SpinnerLoader from "../Common/Spinner";
import TypingEffect from "./AnimatedText";
const dummyUsers = [
  {
    id: "LVL001",
    username: "superadmin@levelsync.com",
    password: "Admin@123",
    role: "Super Admin",
    permission: [
      "DASHBOARD SR",
      "DASHBOARD HQ",
      "DASHBOARD AM",
      "DASHBOARD RM",
      "MGR REPORTS",
      "SR REPORTS",
      "COUNTRY REPORTS",
      "ADD USER",
      "ADD ROLE",
      "BROWSE USER",
      "SHOW DEACTIVE USER",
      "LAST ACCESS",
      "GPS VIEW",
      "Logs",
      "DOWNLOAD LABELS",
      "AUTOMATE BOOK",
      "AUTOMATE CONTACT",
      "REQUEST DISTRIBUTOR",
      "ADD DISTRIBUTOR",
      "BROWSE DISTRIBUTOR",
      "ADD CONTACT",
      "EDIT CONTACT",
      "BROWSE CONTACTS",
      "ADD BOOK",
      "BROWSE BOOK",
      "SHOW PIPELINE",
      "SALES PIPELINE",
      "SHOW ADOPT",
      "VIEW SELF INVENTORY",
      "VIEW FULLFILLMENT INVENTORY",
      "DASHBOARD MARKETING",
      "User Productivity",
    ],
  },

  {
    id: "LVL002",
    username: "marketing@levelsync.com",
    password: "Market@123",
    role: "Marketing Manager",
    permission: [
      "DASHBOARD MARKETING",
      "DOWNLOAD LABELS",
      "AUTOMATE BOOK",
      "AUTOMATE CONTACT",
      "BROWSE CONTACTS",
      "Logs",
      "User Productivity",
      "SHOW PIPELINE",
    ],
  },

  {
    id: "LVL003",
    username: "rm@levelsync.com",
    password: "RM@123",
    role: "Regional Manager",
    permission: [
      "DASHBOARD RM",
      "MGR REPORTS",
      "COUNTRY REPORTS",
      "SHOW PIPELINE",
      "SALES PIPELINE",
      "SHOW ADOPT",
      "VIEW FULLFILLMENT INVENTORY",
      "BROWSE CONTACTS",
      "GPS VIEW",
      "User Productivity",
    ],
  },

  {
    id: "LVL004",
    username: "am@levelsync.com",
    password: "AM@123",
    role: "Area Manager",
    permission: [
      "DASHBOARD AM",
      "MGR REPORTS",
      "ASSIGN MEETING",
      "SHOW PIPELINE",
      "SHOW ADOPT",
      "BROWSE CONTACTS",
      "ADD CONTACT",
      "EDIT CONTACT",
      "VIEW SELF INVENTORY",
    ],
  },

  {
    id: "LVL005",
    username: "sr1@levelsync.com",
    password: "SR1@123",
    role: "Sales Representative 1",
    permission: [
      "DASHBOARD SR",
      "SR REPORTS",
      "ADD CSP",
      "ADD CONTACT",
      "EDIT CONTACT",
      "ADD BOOK",
      "BROWSE BOOK",
      "SHOW ADOPT",
      "VIEW SELF INVENTORY",
      "GPS VIEW",
    ],
  },

  {
    id: "LVL006",
    username: "sr2@levelsync.com",
    password: "SR2@123",
    role: "Sales Representative 2",
    permission: [
      "DASHBOARD SR",
      "SR REPORTS",
      "ADD CSP",
      "ADD CONTACT",
      "SHOW PIPELINE",
      "SHOW ADOPT",
      "VIEW SELF INVENTORY",
      "BROWSE CONTACTS",
    ],
  },

  {
    id: "LVL007",
    username: "inventory@levelsync.com",
    password: "Inventory@123",
    role: "Inventory Manager",
    permission: [
      "VIEW SELF INVENTORY",
      "VIEW FULLFILLMENT INVENTORY",
      "BROWSE BOOK",
      "SHOW PIPELINE",
      "SHOW ADOPT",
      "Logs",
    ],
  },

  {
    id: "LVL008",
    username: "hr@levelsync.com",
    password: "HR@123",
    role: "HR Admin",
    permission: [
      "ADD USER",
      "ADD ROLE",
      "BROWSE USER",
      "SHOW DEACTIVE USER",
      "LAST ACCESS",
      "Logs",
      "User Productivity",
    ],
  },

  {
    id: "LVL009",
    username: "support@levelsync.com",
    password: "Support@123",
    role: "Support Executive",
    permission: [
      "Logs",
      "BROWSE CONTACTS",
      "GPS VIEW",
      "LAST ACCESS",
      "User Productivity",
      "SHOW PIPELINE",
    ],
  },

  {
    id: "LVL010",
    username: "distributor@levelsync.com",
    password: "Distributor@123",
    role: "Distributor Manager",
    permission: [
      "REQUEST DISTRIBUTOR",
      "ADD DISTRIBUTOR",
      "BROWSE DISTRIBUTOR",
      "SHOW ADOPT",
      "BROWSE CONTACTS",
      "SHOW PIPELINE",
    ],
  },

  {
    id: "LVL011",
    username: "analyst@levelsync.com",
    password: "Analyst@123",
    role: "Business Analyst",
    permission: [
      "COUNTRY REPORTS",
      "SR REPORTS",
      "MGR REPORTS",
      "SHOW PIPELINE",
      "User Productivity",
      "LAST ACCESS",
      "Logs",
    ],
  },

  {
    id: "LVL012",
    username: "manager@levelsync.com",
    password: "Manager@123",
    role: "General Manager",
    permission: [
      "DASHBOARD HQ",
      "DASHBOARD RM",
      "MGR REPORTS",
      "COUNTRY REPORTS",
      "SHOW PIPELINE",
      "SHOW ADOPT",
      "VIEW FULLFILLMENT INVENTORY",
      "BROWSE CONTACTS",
      "ADD USER",
      "LAST ACCESS",
      "Logs",
    ],
  },
];
const Login = () => {
  const [password, setPassword] = useState("");
  const [loginscreentab, setloginscreentab] = useState(1);
  const [loading, setloading] = useState(false);

  const userNameRef = useRef();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const AuthHandle = async (e) => {
    e.preventDefault();

    try {
      setloading(true);

      const username = userNameRef?.current?.value;

      const foundUser = dummyUsers.find(
        (user) =>
          user.username === username && user.password === password
      );

      if (foundUser) {
        localStorage.setItem("AuthName", foundUser.username);

        localStorage.setItem(
          "Apppermission",
          JSON.stringify(foundUser.permission)
        );

        localStorage.setItem("isauthenticatesd", true);

        localStorage.setItem(
          "_authData",
          JSON.stringify(foundUser)
        );

        dispatch(AuthReducer(foundUser));

        dispatch(handlePermissions(foundUser.permission));

        dispatch(handleIsloggedinreducer(true));

        toast.success("Login Successful");

        navigate("/");
      } else {
        toast.error("Invalid Email or Password");
      }
    } catch (err) {
      toast.error(err?.message);
    } finally {
      setloading(false);
    }
  };

  const resetHandler = async (e) => {
    e.preventDefault();

    toast.success("Reset link sent successfully");
    setloginscreentab(1);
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
                  <h1 className="text-3xl text-[#3942B0] font-bold crkc7">
                    LEVELSYNC
                  </h1>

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
                          className="c03gb c3ff8 w-100imp"
                          type="email"
                          autoFocus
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
                          className="c03gb c3ff8 w-100imp"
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
                      >
                        {loading && (
                          <SpinnerLoader
                            IsFormButton={true}
                            loading={loading}
                          />
                        )}

                        {!loading && "Sign In"}
                      </button>
                    </div>
                  </form>

                  <div className="mt-5 text-sm text-gray-500">
                    <p className="font-semibold">Demo Credentials:</p>

                    <p>
                      superadmin@levelsync.com / Admin@123
                    </p>

                    <p>
                      marketing@levelsync.com / Market@123
                    </p>

                    <p>
                      salesrep1@levelsync.com / Rep@123
                    </p>
                  </div>
                </div>
              ) : (
                <div className="ciiqv cofxq c3ff8 c9r0z c0ycj">
                  <h1 className="text-3xl text-[#3942B0] font-bold crkc7">
                    Reset your Password
                  </h1>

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
                          className="c03gb c3ff8 w-100imp"
                          type="email"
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

                  <div
                    className="mt-4 text-blue-500 cursor-pointer"
                    onClick={() => setloginscreentab(1)}
                  >
                    Back to Login
                  </div>
                </div>
              )}
            </div>
          </div>

          <div
            className="hiddenvalue c52db c108j csmh2 csp9v cke32 cvqv9 relative"
            aria-hidden="true"
          >
            <div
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
              }}
            >
              <div className="absolute text-white left-10">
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