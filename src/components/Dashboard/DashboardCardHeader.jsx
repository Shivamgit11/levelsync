// Card Header Based upon The Account Type

import moment from "moment";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import { Toolbar, Tooltip } from "@mui/material";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
//Account Type SR
export const srCardHeader = {
  Coverage: [
    {
      title: "Institute",
      key: "instituteName",
    },
    {
      title: "Meeting Date",
      key: "planDate",
      Cell: (row, index) => (
        <div>{moment(row?.planDate).format("DD MMM YYYY h:mm A")}</div>
      ),
    },
    { title: "Note", key: "note" },
    {
      title: "",
      key: "note",
      Cell: (row, index) => (
        <div className="cursor-pointer" onClick={() => functioncliced("js")}>
          <Tooltip title="Register as Call" placement="top">
            {" "}
            {CENGAGE_SAMS_SVGS?.followUpSvg}
          </Tooltip>
        </div>
      ),
    },
  ],
  BookShelf: [
    {
      title: "Title Name",
      key: "title",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"200px"} Text={row?.title} />
      ),
    },
    {
      title: "requested Date",
      key: "requested",
      Cell: (row, index) => (
        <div>{moment(row?.requestedDate).format("DD MMM YYYY")}</div>
      ),
    },
    {
      title: "Copy Requested",
      key: "copyRequested",
    },
  ],
  BookShelfAm: [
    {
      title: "Title Name",
      key: "Book",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"200px"} Text={row?.title} />
      ),
    },
    {
      title: "Copy Requested",
      key: "copyRequested",
    },
    {
      title: "requested",
      key: "requested",
      Cell: (row, index) => (
        <div>{moment(row?.requestedDate).format("DD MMM YYYY")}</div>
      ),
    },
  ],
  MissedActivities: [
    {
      title: "Name",
      key: "instituteName",
      Cell: (row, index) => (
        <div>
          {" "}
          <WordWrapEllipse MaxWidth={"300px"} Text={row?.instituteName} />
        </div>
      ),
    },
    {
      title: "Meeting Date",
      key: "planDate",
      Cell: (row, index) => (
        <div>{moment(row?.planDate).format("DD MMM YYYY h:mm A")}</div>
      ),
    },
    { title: "Note", key: "note" },
  ],
  AMMissedActivities: [
    {
      title: "Activity",
      key: "instituteName",
      Cell: (row, index) => (
        <div>
          {" "}
          <WordWrapEllipse MaxWidth={"300px"} Text={row?.instituteName} />
        </div>
      ),
    },
    {
      title: "Plan Date",
      key: "planDate",
      Cell: (row, index) => (
        <div>{moment(row?.planDate).format("DD MMM YYYY h:mm A")}</div>
      ),
    },
    { title: "Status", key: "note" },
  ],
  Entity: [
    { title: "Name", key: "keyName" },
    { title: "Type", key: "label" },
    {
      title: "Requested Date",
      key: "requestedBy",
      Cell: (row, index) => (
        <div>{moment(row?.requestedDate).format("DD MMM YYYY")}</div>
      ),
    },
  ],
  settledquantity: [
    {
      title: "Name",
      key: "bookName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.bookName} />
      ),
    },
    { title: "Quantity", key: "notSettledQuantity" },
    {
      title: " ",
      key: "notSettledQuantity",
      Cell: (row, index) => (
        <Tooltip title="Update" placement="right">
          {CENGAGE_SAMS_SVGS.updateicons}
        </Tooltip>
      ),
    },
  ],
  approvependingrequest: [
    {
      title: "Book",
      MinWidth: "400px",
      key: "title",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"200px"} Text={row?.title} />
      ),
    },
    {
      title: "Copy Requested",
      key: "copyRequested",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"100px"} Text={row?.copyRequested ?? ""} />
      ),
    },
    {
      title: "",
      key: "copyRequested",
      Cell: (row, index) => (
        <>
          {row?.bookID && (
            <div className="grid grid-cols-2 cursor-pointer">
              <div>
                <CheckCircleIcon sx={{ color: "#3942B0" }} />
              </div>
              <div>
                <CancelIcon sx={{ color: "red" }} />
              </div>
            </div>
          )}
        </>
      ),
    },
  ],
  teamsactivity: [
    {
      title: "Sales Rep",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.salesRepName} />
      ),
    },
    {
      title: "Calls",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.callSize} />
      ),
    },
    {
      title: "Adoption",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.adoption} />
      ),
    },
  ],
  approvePendingRequestForUniversity: [
    {
      title: "Name",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.keyName} />
      ),
    },

    {
      title: " ",
      key: "notSettledQuantity",
      Cell: (row, index) => (
        <div className="flex justify-end">
          <div
            className="cursor-pointer hover:bg-[#CDDEFF] "
            onClick={() => functioncliced(row)}
          >
            <Tooltip title="Add" placement="right">
              {CENGAGE_SAMS_SVGS.plusIconSvgIcon}
            </Tooltip>
          </div>
        </div>
      ),
    },
  ],
  teamsCoverage: [
    {
      title: "Institute Name",
      key: "instituteName",
    },
    {
      title: "Meeting Date",
      key: "planDate",
      Cell: (row, index) => (
        <div>
          {row?.planDate
            ? moment(row?.planDate).format("DD MMM YYYY h:mm A")
            : ""}
        </div>
      ),
    },
    { title: "Note", key: "note" },
  ],
  DashboardFullFillmentTabRequested: [
    {
      title: "Sr No",
      key: "srno",

      Cell: (row, index) => <div>{index + 1}</div>,
    },
    {
      title: "Shipped To",
      key: "shipTo ",
      Cell: (row, index) => (
        <div>
          {" "}
          <WordWrapEllipse MaxWidth={"300px"} Text={row?.shipTo} />
        </div>
      ),
    },
    {
      title: "Address",
      key: "address1",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"300px"} Text={row?.address1} />
      ),
    },
    { title: "State", key: "state", accessor: "state" },
    { title: "Requested By", key: "userFirstName", accessor: "userFirstName" },
  ],
  DashboardFullFillmentInsideTabRequested: [
    {
      title: "Book ISBN",
      key: "bookisbn",
      accessor: "bookisbn",
    },
    {
      title: "Author",
      key: "author",
      accessor: "author",
    },
    { title: "Title", key: "title", accessor: "title" },
    { title: "Edition", key: "edition", accessor: "edition" },
    { title: "Requested", key: "requested", accessor: "requested" },
    { title: "Available", key: "available", accessor: "available" },
    { title: "Book Category", key: "bookcategory", accessor: "bookcategory" },
    { title: "Date", key: "date", accessor: "date" },
  ],
  DashboardFullFillmentTabRequestedShipped: [
    {
      title: "Sr No",
      key: "srno",

      Cell: (row, index) => <div>{index + 1}</div>,
    },
    {
      title: "Reference No.",
      key: "refNumber",
    },
    {
      title: "Shipped To",
      key: "shipTo ",
      Cell: (row, index) => (
        <div>
          {" "}
          <WordWrapEllipse MaxWidth={"300px"} Text={row?.shipTo} />
        </div>
      ),
    },
    {
      title: "Address",
      key: "address1",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"300px"} Text={row?.address1} />
      ),
    },
    { title: "State", key: "state", accessor: "state" },
    { title: "Requested By", key: "userFirstName", accessor: "userFirstName" },
    {
      title: "Shipment No",
      key: "shipmentNumber",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"300px"} Text={row?.shipmentNumber} />
      ),
    },
  ],
  DashboardWareHouseApprovedTableData: [
    {
      title: "Sr No",
      key: "srno",

      Cell: (row, index) => <div>{index + 1}</div>,
    },
    // {
    //   title: "Refrence No",
    //   key: "shipTo ",
    //   Cell: (row, index) => (
    //     <div>
    //       {" "}
    //       <WordWrapEllipse MaxWidth={"300px"} Text={row?.refNumber} />
    //     </div>
    //   ),
    // },
    {
      title: "Shipped To",
      key: "shipTo ",
      Cell: (row, index) => (
        <div>
          {" "}
          <WordWrapEllipse MaxWidth={"300px"} Text={row?.shipTo} />
        </div>
      ),
    },
    {
      title: "Address",
      key: "address1",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"300px"} Text={row?.address1} />
      ),
    },
    { title: "State", key: "state", accessor: "state" },
    { title: "Requested By", key: "userFirstName", accessor: "userFirstName" },
    {
      title: "Shipment No.",
      key: "shipmentNumber",
      accessor: "shipmentNumber",
    },
  ],
  DashboardWareHouseDispatchTableData: [
    {
      title: "Sr No",
      key: "srno",

      Cell: (row, index) => <div>{index + 1}</div>,
    },
    {
      title: "Reference No.",
      key: "srno",

      Cell: (row, index) => <div>{index + 1}</div>,
    },
    {
      title: "Shipped To",
      key: "shipTo ",
      Cell: (row, index) => (
        <div>
          {" "}
          <WordWrapEllipse MaxWidth={"300px"} Text={row?.shipTo} />
        </div>
      ),
    },
    {
      title: "Address",
      key: "address1",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"300px"} Text={row?.address1} />
      ),
    },
    { title: "State", key: "state", accessor: "state" },
    { title: "Requested By", key: "userFirstName", accessor: "userFirstName" },
    {
      title: "Shipment No.",
      key: "srno",

      Cell: (row, index) => (
        <div>
          <input type="text" />
        </div>
      ),
    },
  ],
};

const functioncliced = (value) => {
  console.log(value);
};

{
  /* <div>{moment(row?.requestedDate).format("DD MMM YYYY")}</div> */
}
