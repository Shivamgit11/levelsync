import React, { Fragment, useState } from "react";
import Sidebar from "../../partials/Sidebar";
import Header from "../../partials/Header";
import CommonModal from "../Common/Modals/CommonModal";
import WrapperComponent from "./Wrapper";
import { ModalContext } from "../../utils/Context/ModalContext";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Fragment>
      <div className="flex h-screen overflow-hidden dark_color_setter ">
        {/* Sidebar */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* Content area */}
        <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
          {/*  Site header */}
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

          <main>
            <div
              className="p-[2rem]"
              style={{
                paddingBottom: "0px",
              }}
            >
              <WrapperComponent />
            </div>
          </main>
        </div>
      </div>
      {/* <CommonModal /> */}
    </Fragment>
  );
};

export default Layout;
