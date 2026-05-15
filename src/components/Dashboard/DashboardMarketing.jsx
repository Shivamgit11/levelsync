import React, { useEffect, useState } from "react";
import WelcomeBanner from "../../partials/dashboard/WelcomeBanner";
import DashboardCard07 from "../../partials/dashboard/DashboardCard07";
import useDashboardPermission from "./Dashboardhelpers";
import DashboardCard06 from "../../partials/dashboard/DashboardCard06";
import { useDispatch, useSelector } from "react-redux";

import moment from "moment";
import { Tooltip } from "@mui/material";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import { useNavigate } from "react-router-dom";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import {
  getDashboardAmCoveragePlan,
  getDashboardSettledQuantity,
  getDashboardSrCoveragePlan,
} from "../../utils/Store/Dashboard/Dashboardslice";
import PredefinedModal from "../Common/Modals/CommonModal/CommonModal2";
import BrowseUpdateInventory from "../Browse/BrowseUpdateInventory";

const DashboardMarketing = () => {
  const [dateTabs, setDateTabs] = useState([]);
  const [selectedtab, setselectedtab] = useState();
  const [permissedHeaders, setPermissedHeaders] = useState();
  const [firstload, setfirstload] = useState(false);
  const { permissions } = useSelector((state) => state.auth || {});
  const [openInventoryModal, setOpenInventoryModal] = useState({
    open: false,
    data: [],
  });
  const { dashboardData, dashboardDataloading } = useSelector(
    (state) => state.dashboard
  );
  const [selecteddate, setselecteddate] = useState();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const dashboardPermissions = useDashboardPermission(permissions);

  const functioncliced = (value) => {
    navigate("/call/execute", {
      state: {
        data: value,
      },
    });
  };

  const getDashboardData = async (IsFilter = false) => {
    try {
      if (permissions?.includes("DASHBOARD SR")) {
        dispatch(getDashboardSrCoveragePlan(selecteddate));
      } else {
        dispatch(getDashboardAmCoveragePlan(selecteddate));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (firstload) {
      setPermissedHeaders((prev) => [
        {
          ...prev?.[0],
          Title: `My Coverage Plan of ${moment(selecteddate).format(
            "MMM D YYYY"
          )}`,
        },
        ...prev.slice(1),
      ]);

      getDashboardData(true);
    } else {
      setfirstload(true);
    }

    const today = new Date();
    const tabs = [];

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const options = { weekday: "short", month: "short", day: "numeric" };
      const formattedDate = date.toLocaleDateString("en-US", options);

      tabs.push(
        <button
          key={i}
          onClick={() => {
            setselectedtab(i);
            setselecteddate(moment(date).format("DD-MM-YYYY"));
          }}
          className={`tab-btn ${
            selectedtab === i ? "bg-[#3942B0] text-[#FFFFFF]" : "text-[#454545]"
          }  dark:text-white focus:outline-none border-b border-gray-300 py-[1rem] px-4 text-sm font-medium   hover:text-gray-800 hover:border-gray-400`}
        >
          {formattedDate}
        </button>
      );
    }

    setDateTabs(tabs);
  }, [selectedtab]);

  useEffect(() => {
    if (permissions) {
     
      setPermissedHeaders(dashboardPermissions["MARKETING ADDITIONAL"]);
    }
  }, [permissions, dashboardPermissions, dashboardData?.settledquantity]);


  return (
    <div className="">
      <WelcomeBanner />

      <div className="grid grid-cols-12 gap-8">
        {(permissions?.includes("DASHBOARD SR") ||
          permissions?.includes("DASHBOARD AM") ||
          permissions?.includes("DASHBOARD RM")) && (
          <div className="col-span-2 mt-[5%]">
            <div className="flex flex-col">
              {/* Date Tabs */}
              {dateTabs}
            </div>
          </div>
        )}

        {permissedHeaders?.map((item, index) =>
          index === 0 || item?.IsDivSeparater ? (
            <DashboardCard06
              key={index}
              title={item?.Title}
              tableHeaders={item?.tableHeader}
              isSeparate={item?.isSeparate}
              IsDivSeparater={item?.IsDivSeparater}
              Isloading={dashboardDataloading?.[item?.tableDataKey]}
              tableData={
                dashboardData?.[item?.tableDataKey] === null
                  ? []
                  : dashboardData?.[item?.tableDataKey]
              }
              isTabBase={item?.isTabBase}
              permissions={item}
            />
          ) : (
            <DashboardCard07
              key={index}
              title={item?.Title}
              tableHeaders={item?.tableHeader}
              Isloading={dashboardDataloading?.[item?.tableDataKey]}
              tableData={
                dashboardData?.[item?.tableDataKey] === null
                  ? []
                  : dashboardData?.[item?.tableDataKey]
              }
            />
          )
        )}

        {openInventoryModal?.open && (
          <PredefinedModal
            OPENPOPUP={openInventoryModal?.open}
            CONTENT={
              <BrowseUpdateInventory
                Data={openInventoryModal?.data}
                HandleCLose={(value) => {
                  if (value === "done") dispatch(getDashboardSettledQuantity());
                  setOpenInventoryModal(false);
                }}
              />
            }
            MAXWIDTH={800}
            HandleClosePopup={() => {
              setOpenInventoryModal(false);
            }}
            HANDLECLSOEPOPUP={() => {
              setOpenInventoryModal(false);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default DashboardMarketing;
