import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import universallogo from "../Assets/Images/Auth/levelsynclogovertical.png";

import SidebarLinkGroup from "./SidebarLinkGroup";
import { sidebardata } from "../utils/Helpers/Commondata";
import { useSelector } from "react-redux";
import { DashboardIcon } from "../Assets/Svgs/Commonsvg";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  const { pathname } = location;

  const trigger = useRef(null);
  const sidebar = useRef(null);

  const storedSidebarExpanded = localStorage.getItem("sidebar-expanded");
  const [sidebarExpanded, setSidebarExpanded] = useState(
    storedSidebarExpanded === null ? false : storedSidebarExpanded === "true"
  );
  const { Authdata, isLoggedIn, permissions } = useSelector(
    (state) => state.auth
  );
  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!sidebar.current || !trigger.current) return;
      if (
        !sidebarOpen ||
        sidebar.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setSidebarOpen(false);
    };
    document?.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  });

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (!sidebarOpen || keyCode !== 27) return;
      setSidebarOpen(false);
    };
    document?.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  });

  useEffect(() => {
    localStorage.setItem("sidebar-expanded", sidebarExpanded);
    if (sidebarExpanded) {
      document.querySelector("body").classList.add("sidebar-expanded");
    } else {
      document.querySelector("body").classList.remove("sidebar-expanded");
    }
  }, [sidebarExpanded]);

  return (
    <div>
      {/* Sidebar backdrop (mobile only) */}
      <div
        className={`fixed inset-0 bg-theme-darkblue bg-opacity-30 z-40 lg:hidden lg:z-auto transition-opacity duration-200 ${
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      ></div>

      {/* Sidebar */}
      <div
        id="sidebar"
        ref={sidebar}
        className={`flex flex-col absolute z-40 left-0 top-0 lg:static lg:left-auto lg:top-auto lg:translate-x-0 h-screen overflow-y-scroll lg:overflow-y-auto no-scrollbar w-64 lg:w-20 lg:sidebar-expanded:!w-64 2xl:!w-64 shrink-0  bg-theme-darkblue p-4 transition-all duration-200 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-64"
        }`}
      >
        {/* Sidebar header */}
        <div className="flex justify-between mb-10  sm:px-2">
          {/* Close button */}
          <button
            ref={trigger}
            className="lg:hidden text-slate-500 hover:text-white"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-controls="sidebar"
            aria-expanded={sidebarOpen}
          >
            <span className="sr-only">Close sidebar</span>
            <svg
              className="w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M10.7 18.7l1.4-1.4L7.8 13H20v-2H7.8l4.3-4.3-1.4-1.4L4 12z" />
            </svg>
          </button>
          {/* Logo */}
          <NavLink end to="/" className="block">
            <div
              style={{
                backgroundImage: `url(${universallogo})`,

                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                height: "50px",
                width: "220px",
              }}
            ></div>
          </NavLink>
        </div>

        {/* Links */}
        <div className="space-y-8">
          {/* Pages group */}
          <div>
            <h3 className="text-xs uppercase text-white font-semibold pl-3">
              <span
                className="hidden lg:block lg:sidebar-expanded:hidden 2xl:hidden text-center w-6"
                aria-hidden="true"
              >
                •••
              </span>
              {/* <span className="lg:hidden lg:sidebar-expanded:block 2xl:block">
                Pages
              </span> */}
            </h3>
            <ul className="mt-3">
              {/* Dashboard */}
              {sidebardata.map((item) => {
                return item.ischild ? (
                  <React.Fragment key={item.id}>
                    {item?.accessor?.some((value) =>
                      permissions?.includes(value)
                    ) && (
                      <SidebarLinkGroup
                        activecondition={pathname.includes(
                          `${item?.checkingvalue}`
                        )}
                      >
                        {(handleClick, open) => {
                          return (
                            <React.Fragment>
                              <a
                                href="#0"
                                className={`block text-slate-200 truncate transition duration-150 ${
                                  pathname.includes(`${item?.checkingvalue}`)
                                    ? "hover:text-slate-200"
                                    : "hover:text-white"
                                }`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  sidebarExpanded
                                    ? handleClick()
                                    : setSidebarExpanded(true);
                                }}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center">
                                    {pathname.includes(`${item?.checkingvalue}`)
                                      ? item?.activeIcon
                                      : item?.inactiveIcon}
                                    <span className="text-sm font-medium ml-3 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">
                                      {item?.name}
                                    </span>
                                  </div>
                                  {/* Icon */}
                                  <div className="flex shrink-0 ml-2">
                                    <svg
                                      className={`w-3 h-3 shrink-0 ml-1 fill-current text-[#A3A1A4] ${
                                        open && "rotate-180"
                                      }`}
                                      viewBox="0 0 12 12"
                                    >
                                      <path d="M5.9 11.4L.5 6l1.4-1.4 4 4 4-4L11.3 6z" />
                                    </svg>
                                  </div>
                                </div>
                              </a>
                              <div className="lg:hidden lg:sidebar-expanded:block 2xl:block">
                                <ul
                                  className={`pl-9 mt-1 ${!open && "hidden"}`}
                                >
                                  {item?.childdata?.map(
                                    (childItem, childIndex) =>
                                      childItem?.accessor?.some((value) =>
                                        permissions?.includes(value)
                                      ) &&
                                      (childItem?.ischild ? (
                                        <div key={childIndex}>
                                          {" "}
                                          <SidebarLinkGroup
                                            activecondition={pathname.includes(
                                              `${item?.checkingvalue}`
                                            )}
                                            extraclass={"padding-left-none"}
                                          >
                                            {(handleClick, open) => {
                                              return (
                                                <React.Fragment>
                                                  <a
                                                    href="#0"
                                                    className={`block text-slate-200 truncate transition duration-150 ${
                                                      pathname.includes(
                                                        `${item?.checkingvalue}`
                                                      )
                                                        ? "hover:text-slate-200"
                                                        : "hover:text-white"
                                                    }`}
                                                    onClick={(e) => {
                                                      e.preventDefault();
                                                      sidebarExpanded
                                                        ? handleClick()
                                                        : setSidebarExpanded(
                                                            true
                                                          );
                                                    }}
                                                  >
                                                    <div className="flex items-center justify-between">
                                                      <div className="flex items-center">
                                                        <span className="text-sm font-medium ml-[0.2rem] lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">
                                                          {childItem?.name}
                                                        </span>
                                                      </div>
                                                      {/* Icon */}
                                                      <div className="flex shrink-0 ml-2">
                                                        <svg
                                                          className={`w-3 h-3 shrink-0 ml-1 fill-current text-[#A3A1A4] ${
                                                            open && "rotate-180"
                                                          }`}
                                                          viewBox="0 0 12 12"
                                                        >
                                                          <path d="M5.9 11.4L.5 6l1.4-1.4 4 4 4-4L11.3 6z" />
                                                        </svg>
                                                      </div>
                                                    </div>
                                                  </a>
                                                  <div className="lg:hidden lg:sidebar-expanded:block 2xl:block">
                                                    <ul
                                                      className={`pl-3 mt-1 ${
                                                        !open && "hidden"
                                                      }`}
                                                    >
                                                      {childItem?.childdata?.map(
                                                        (childItem) =>
                                                          childItem?.accessor?.some(
                                                            (value) =>
                                                              permissions?.includes(
                                                                value
                                                              )
                                                          ) &&
                                                          (childItem?.ischild &&
                                                          1 === 1 ? (
                                                            <div>working</div>
                                                          ) : (
                                                            <li
                                                              key={childItem.id}
                                                              className="mb-1 last:mb-0"
                                                            >
                                                              <NavLink
                                                                end
                                                                to={
                                                                  childItem?.linkto
                                                                }
                                                                className={({
                                                                  isActive,
                                                                }) =>
                                                                  `block transition duration-150 truncate ${
                                                                    isActive
                                                                      ? "text-white"
                                                                      : "text-[#A3A1A4] hover:text-slate-200"
                                                                  }`
                                                                }
                                                              >
                                                                <span className="text-sm font-medium lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">
                                                                  {
                                                                    childItem.name
                                                                  }
                                                                </span>
                                                              </NavLink>
                                                            </li>
                                                          ))
                                                      )}
                                                    </ul>
                                                  </div>
                                                </React.Fragment>
                                              );
                                            }}
                                          </SidebarLinkGroup>
                                        </div>
                                      ) : (
                                        <li
                                          key={childItem.id}
                                          className="mb-1 last:mb-0"
                                        >
                                          <NavLink
                                            end
                                            to={childItem?.linkto}
                                            className={({ isActive }) =>
                                              `block transition duration-150 truncate ${
                                                isActive
                                                  ? "text-white"
                                                  : "text-[#A3A1A4] hover:text-slate-200"
                                              }`
                                            }
                                          >
                                            <span className="text-sm font-medium lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">
                                              {childItem.name}
                                            </span>
                                          </NavLink>
                                        </li>
                                      ))
                                  )}
                                </ul>
                              </div>
                            </React.Fragment>
                          );
                        }}
                      </SidebarLinkGroup>
                    )}
                  </React.Fragment>
                ) : (
                  //DASHBOARD AM
                  (item?.accessor
                    ? item?.accessor?.some((value) =>
                        permissions?.includes(value)
                      )
                    : permissions?.includes("DASHBOARD SR") ||
                      permissions?.includes("DASHBOARD HQ") ||
                      permissions?.includes("DASHBOARD AM") ||
                      permissions?.includes("DASHBOARD RM") ||
                      permissions.includes("DASHBOARD MARKETING") ||
                      permissions?.includes("WAREHOUSE") ||
                      permissions?.includes("DASHBOARD FULFILLMENT")) && (
                    <li
                      key={item.id}
                      className={`px-3 py-2 rounded-sm mb-0.5 last:mb-0 ${
                        pathname.includes(`${item?.checkingvalue}`) &&
                        " bg-theme-mediumblue"
                      }`}
                    >
                      <NavLink
                        end
                        to={item?.linkto}
                        className={`block text-slate-200 truncate transition duration-150 ${
                          pathname.includes(`${item?.checkingvalue}`)
                            ? "hover:text-slate-200"
                            : "hover:text-white"
                        }`}
                      >
                        <div className="flex items-center">
                          <DashboardIcon
                            usePredefinedColor={pathname.includes(
                              `${item?.checkingvalue}`
                            )}
                          />
                          <span className="text-sm font-medium ml-3 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">
                            {item?.name}
                          </span>
                        </div>
                      </NavLink>
                    </li>
                  )
                );
              })}
            </ul>
          </div>
          {/* More group */}
        </div>

        {/* Expand / collapse button */}
        <div className="pt-3 hidden lg:inline-flex 2xl:hidden justify-end mt-auto">
          <div className="px-3 py-2">
            <button onClick={() => setSidebarExpanded(!sidebarExpanded)}>
              <span className="sr-only">Expand / collapse sidebar</span>
              <svg
                className="w-6 h-6 fill-current sidebar-expanded:rotate-180"
                viewBox="0 0 24 24"
              >
                <path
                  className="text-[#A3A1A4]"
                  d="M19.586 11l-5-5L16 4.586 23.414 12 16 19.414 14.586 18l5-5H7v-2z"
                />
                <path className="text-[#454545]" d="M3 23H1V1h2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
