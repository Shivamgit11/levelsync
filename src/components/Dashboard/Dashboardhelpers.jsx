import { useEffect, useState } from "react";
import { srCardHeader } from "./DashboardCardHeader";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import { Tooltip } from "@mui/material";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import { useDispatch, useSelector } from "react-redux";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import ActionUniversity from "../Action/ActionUniversity";
import CourseComponent from "../Action/ActionCourse";
import AddInstitute from "../Action/AddInstitute";
import ChannelPartner from "../Action/ChannelPartner";
import ActionDepartMent from "../Action/ActionDepartment";
import CityComponentAction from "../Action/ActionCity";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { approveOrRejectPendingRequest } from "../../utils/Store/Dashboard/Dashboardslice";
import SpinnerLoader from "../Common/Spinner";
import {
  COUNTRY_REP_WISE_REPORT_DATA,
  COUNTRY_REP_WISE_TERRITORY_DATA,
  DASHBOARD_FULLFILLMENT_ACTION_API,
  DASHBOARD_FULLFILLMENT_DOWNLOAD_URL,
  DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
  DASHBOARD_FULLFILLMENT_TAB_DATA,
  DASHBOARD_FULLFILLMENT_TAB_DATA_SHIPPED,
  GET_CHANNEL_PARTNER_LEVEL_1,
  GET_CHANNEL_PARTNER_LEVEL_2,
  GET_DEPT_BY_INST,
  GET_INST_TYPE_BY_UNIV,
  GET_INST__BY_INST_TYPE,
  GET_INTERNAL_EMPLOYEE_CONTACTS,
  GET_MARKETING_CHANNEL_PARTNER_CONTACT,
  GET_MARKETING_CONTACTS,
  GET_STATES_BY_REGION,
  GET_UNIV_BY_UNIV_TYPES,
  GET_UNIV_TYPES_BY_STATES,
  USERCATEGORY,
} from "../../utils/Services/apiroutes";

export const card1header = ["Institute", "Date", "Note"];
export const cart1body = [
  ["IIT-DELHI", "20-5-2000", ""],
  ["BANARAS HINDU UNIVERSITY", "20-5-2010", ""],
  ["DELHI UNIVERSIYT", "20-5-2005", ""],
  ["PATNA SCIENCE COLLEGE", "20-5-1980", ""],
  ["MITHILA UNIVERSITY", "20-5-1975", ""],
];

export const card2header = ["Book", "Requested"];
export const cart2body = [
  ["Complete Mathematics for JEE Main", "1"],
  ["Physics Fundamentals", "2"],
  ["Chemistry Basics", "3"],
  ["Advanced Programming in Python", "1"],
  ["Data Structures and Algorithms", "2"],
];

export const card3header = ["Activity", "Plan Date", "Status"];

export const card3data = [
  ["Meeting with Client", "2024-01-10", "Pending"],
  ["Project Presentation", "2024-02-15", "In Progress"],
  ["Team Building Workshop", "2024-03-05", "Completed"],
  ["Code Review Session", "2024-04-20", "Pending"],
  ["Product Launch Event", "2024-05-28", "Scheduled"],
];

export const card4header = ["Book", "Copies"];

export const card4data = [
  ["The Great Gatsby", "5"],
  ["To Kill a Mockingbird", "8"],
  ["1984", "3"],
  ["Pride and Prejudice", "6"],
  ["The Catcher in the Rye", "4"],
];
export const card5header = ["Sales Rep", "Calls", "Adoptions"];

export const card5data = [
  ["John Doe", "25", "15"],
  ["Jane Smith", "30", "20"],
  ["Chris Johnson", "22", "18"],
  ["Emily Davis", "28", "12"],
];

export const card6header = [
  "University",
  "Institute",
  "Department",
  "Course",
  "Distributor",
];

export const card6data = [
  [
    "ABC University",
    "Engineering Institute",
    "Computer Science",
    "Software Engineering",
    "TechBooks Inc.",
  ],
  [
    "XYZ University",
    "Business School",
    "Marketing Department",
    "Digital Marketing",
    "Academic Press",
  ],
  [
    "LMN University",
    "Science Institute",
    "Physics Department",
    "Quantum Physics",
    "Science Publishers",
  ],
  [
    "PQR University",
    "Medical College",
    "Anatomy Department",
    "Human Anatomy",
    "Medical Books Co.",
  ],
  [
    "EFG University",
    "Arts Institute",
    "Literature Department",
    "World Literature",
    "Liberty Publications",
  ],
];

export const card9header = ["Sales Rep", "Institute", "Date"];

export const card9data = [
  ["Rajesh Sharma", "ABC University", "2024-01-15"],
  ["Priya Singh", "XYZ Institute", "2024-02-10"],
  ["Amit Verma", "LMN College", "2024-03-05"],
  ["Sneha Gupta", "PQR School", "2024-04-20"],
  ["Vikram Yadav", "EFG Academy", "2024-05-28"],
];

// Dashboard Layout with permission

export const DashboardPermission = {
  "DASHBOARD HQ": [
    {
      tableHeader: srCardHeader?.approvePendingRequestForUniversity,
      tableData: "",
      tableDataKey: "UniversityRequest",
      Title: "Approve Pending Request For University",
    },
    {
      tableHeader: srCardHeader?.approvePendingRequestForUniversity,
      tableData: "",
      tableDataKey: "CourseRequest",
      Title: "Approve Pending Request For Course",
    },
    {
      tableHeader: srCardHeader?.approvePendingRequestForUniversity,
      tableData: "",
      tableDataKey: "InstituteRequest",
      Title: "Approve Pending Request For Institute",
    },
    {
      tableHeader: srCardHeader?.approvePendingRequestForUniversity,
      tableData: "",
      tableDataKey: "DistributorRequest",
      Title: "Approve Pending Request For Channel Partner",
    },
    {
      tableHeader: srCardHeader?.approvePendingRequestForUniversity,
      tableData: "",
      tableDataKey: "DepartmentRequest",
      Title: "Approve Pending Request For Department",
    },
    {
      tableHeader: srCardHeader?.approvePendingRequestForUniversity,
      tableData: "",
      tableDataKey: "CityRequest",
      Title: "Approve Pending Request For City",
    },
  ],
  "DASHBOARD SR": [
    {
      tableHeader: srCardHeader?.Coverage,
      tableData: "",
      tableDataKey: "Coverage Plan",
      Title: "My Coverage Plan For Next 7 Days",
    },
    {
      tableHeader: srCardHeader?.BookShelf,
      tableData: "",
      tableDataKey: "BookRequests",
      Title: "Book Shelf(Pending For Approval)",
    },
    {
      tableHeader: srCardHeader?.MissedActivities,
      tableData: "",
      tableDataKey: "MissedActivity",
      Title: "My Missed Activities In Previous 7 Days",
    },
    {
      tableHeader: srCardHeader?.Entity,
      tableData: "",
      tableDataKey: "EntityRequest",
      iscustom: true,
      Title: "Entity Request",
    },
    {
      tableHeader: srCardHeader?.settledquantity,
      tableData: "",
      tableDataKey: "settledquantity",
      iscustom: true,
      Title: "Self Inventory",
    },
  ],
};

// Dashboard Permission Layout working As a Redux function

const useDashboardPermission = (permissions) => {
  const [openModal, setOpenModal] = useState({
    open: false,
    data: "",
  });

  const { dashboardData, dashboardDataloading } = useSelector(
    (state) => state.dashboard
  );
  const dispatch = useDispatch();
  const [dashboardPermission, setDashboardPermission] = useState({
    "DASHBOARD HQ": [],
    "DASHBOARD SR": [],
    "DASHBOARD AM": [],
  });

  const approveTableLayout1 = [
    {
      title: "Name",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.keyName} />
      ),
    },
    {
      title: "Requested By",
      key: "requestedBy", // Updated the key to match the correct data
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.requestedBy} />
      ),
    },
    ...(permissions?.includes("APPROVE UNIVERSITY")
      ? [
          {
            title: " ",
            key: "notSettledQuantity",
            Cell: (row, index) => (
              <div className="flex justify-end">
                <div
                  className="cursor-pointer hover:bg-[#CDDEFF] w-[20px]"
                  onClick={() =>
                    functioncliced(row, "university", 0, "Edit University")
                  }
                >
                  <Tooltip title="Add" placement="right">
                    {CENGAGE_SAMS_SVGS.plusIconSvgIcon}
                  </Tooltip>
                </div>
              </div>
            ),
          },
        ]
      : []),
  ];

  const approveTableLayout2 = [
    {
      title: "Name",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.keyName} />
      ),
    },
    {
      title: "Requested By",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.requestedBy} />
      ),
    },

    ...(permissions?.includes("APPROVE COURSE")
      ? [
          {
            title: " ",
            key: "notSettledQuantity",
            Cell: (row, index) => (
              <div className="flex justify-end">
                <div
                  className="cursor-pointer hover:bg-[#CDDEFF] w-[20px]"
                  onClick={() =>
                    functioncliced(row, "course", 1, "Edit Course")
                  }
                >
                  <Tooltip title="Add" placement="right">
                    {CENGAGE_SAMS_SVGS.plusIconSvgIcon}
                  </Tooltip>
                </div>
              </div>
            ),
          },
        ]
      : []),
  ];
  const approveTableLayout3 = [
    {
      title: "Name",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.keyName} />
      ),
    },
    {
      title: "Requested By",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.requestedBy} />
      ),
    },

    ...(permissions?.includes("APPROVE INSTITUTE")
      ? [
          {
            title: " ",
            key: "notSettledQuantity",
            Cell: (row, index) => (
              <div className="flex justify-end">
                <div
                  className="cursor-pointer hover:bg-[#CDDEFF] w-[20px]"
                  onClick={() =>
                    functioncliced(row, "institute", 2, "Edit Institute")
                  }
                >
                  <Tooltip title="Add" placement="right">
                    {CENGAGE_SAMS_SVGS.plusIconSvgIcon}
                  </Tooltip>
                </div>
              </div>
            ),
          },
        ]
      : []),
  ];
  const approveTableLayout4 = [
    {
      title: "Name",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.keyName} />
      ),
    },
    {
      title: "Requested By",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.requestedBy} />
      ),
    },

    ...(permissions?.includes("APPROVE DISTRIBUTOR")
      ? [
          {
            title: " ",
            key: "notSettledQuantity",
            Cell: (row, index) => (
              <div className="flex justify-end">
                <div
                  className="cursor-pointer hover:bg-[#CDDEFF] w-[20px]"
                  onClick={() =>
                    functioncliced(
                      row,
                      "channelpartner",
                      3,
                      "Edit Channel Partner"
                    )
                  }
                >
                  <Tooltip title="Add" placement="right">
                    {CENGAGE_SAMS_SVGS.plusIconSvgIcon}
                  </Tooltip>
                </div>
              </div>
            ),
          },
        ]
      : []),
  ];
  const approveTableLayout5 = [
    {
      title: "Name",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.keyName} />
      ),
    },
    {
      title: "Requested By",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.requestedBy} />
      ),
    },

    ...(permissions?.includes("APPROVE DEPARTMENT")
      ? [
          {
            title: " ",
            key: "notSettledQuantity",
            Cell: (row, index) => (
              <div className="flex justify-end">
                <div
                  className="cursor-pointer hover:bg-[#CDDEFF] w-[20px]"
                  onClick={() =>
                    functioncliced(row, "department", 4, "Edit Department")
                  }
                >
                  <Tooltip title="Add" placement="right">
                    {CENGAGE_SAMS_SVGS.plusIconSvgIcon}
                  </Tooltip>
                </div>
              </div>
            ),
          },
        ]
      : []),
  ];
  const approveTableLayout6 = [
    {
      title: "Name",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.keyName} />
      ),
    },
    {
      title: "Requested By",
      key: "keyName",
      Cell: (row, index) => (
        <WordWrapEllipse MaxWidth={"400px"} Text={row?.requestedBy} />
      ),
    },

    ...(permissions?.includes("APPROVE CITY")
      ? [
          {
            title: " ",
            key: "notSettledQuantity",
            Cell: (row, index) => (
              <div className="flex justify-end">
                <div
                  className="cursor-pointer hover:bg-[#CDDEFF] w-[20px]"
                  onClick={() => functioncliced(row, "city", 5, "Edit City")}
                >
                  <Tooltip title="Add" placement="right">
                    {CENGAGE_SAMS_SVGS.plusIconSvgIcon}
                  </Tooltip>
                </div>
              </div>
            ),
          },
        ]
      : []),
  ];

  const approvependingrequest = [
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
            <>
              {dashboardDataloading?.approverejectloadig ? (
                <SpinnerLoader IsFormButton={true} loading={true} />
              ) : (
                <div className="grid grid-cols-2 cursor-pointer">
                  <button
                    onClick={() => {
                      dispatch(
                        approveOrRejectPendingRequest({
                          action: 1,
                          bookRequestId: row?.bookRequestID,
                        })
                      );
                    }}
                    disabled={dashboardDataloading?.approverejectloadig}
                  >
                    <Tooltip title="Approve" placement="right">
                      <CheckCircleIcon sx={{ color: "#3942B0" }} />
                    </Tooltip>
                  </button>
                  <button
                    onClick={() => {
                      dispatch(
                        approveOrRejectPendingRequest({
                          action: -1,
                          bookRequestId: row?.bookRequestID,
                        })
                      );
                    }}
                    disabled={dashboardDataloading?.approverejectloadig}
                  >
                    <Tooltip title="Reject" placement="right">
                      <CancelIcon sx={{ color: "red" }} />
                    </Tooltip>
                  </button>
                </div>
              )}
            </>
          )}
        </>
      ),
    },
  ];

  const functioncliced = (row, value, index, header) => {
    setOpenModal({
      open: true,
      parentDat: row,
    });
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        index === 0 ? (
          <ActionUniversity showHeader={false} />
        ) : index === 2 ? (
          <AddInstitute showHeader={false} />
        ) : index === 1 ? (
          <CourseComponent showHeader={false} IsEdit={true} />
        ) : index === 3 ? (
          <ChannelPartner showHeader={false} />
        ) : index === 4 ? (
          <ActionDepartMent showHeader={false} />
        ) : (
          <CityComponentAction showHeader={false} />
        )
      )
    );
    dispatch(
      setModalData({
        size: 1000,
        data: row,
        header: header,
      })
    );
  };
  useEffect(() => {
    const newDashboardPermission = {
      "DASHBOARD HQ": [
        {
          tableHeader: approveTableLayout1,
          tableData: "",
          tableDataKey: "UniversityRequest",
          Title: "Approve Pending Request For University",
        },
        {
          tableHeader: approveTableLayout2,
          tableData: "",
          tableDataKey: "CourseRequest",
          Title: "Approve Pending Request For Course",
        },
        {
          tableHeader: approveTableLayout3,
          tableData: "",
          tableDataKey: "InstituteRequest",
          Title: "Approve Pending Request For Institute",
        },
        {
          tableHeader: approveTableLayout4,
          tableData: "",
          tableDataKey: "DistributorRequest",
          Title: "Approve Pending Request For Channel Partner",
        },
        {
          tableHeader: approveTableLayout5,
          tableData: "",
          tableDataKey: "DepartmentRequest",
          Title: "Approve Pending Request For Department",
        },
        {
          tableHeader: approveTableLayout6,
          tableData: "",
          tableDataKey: "CityRequest",
          Title: "Approve Pending Request For City",
        },
      ],
      "DASHBOARD SR": [
        {
          tableHeader: srCardHeader?.Coverage,
          tableData: "",
          tableDataKey: "Coverage Plan",
          Title: "My Coverage Plan For Next 7 Days",
        },
        {
          tableHeader: srCardHeader?.BookShelf,
          tableData: "",
          tableDataKey: "BookRequests",
          Title: "Book Shelf (Pending For Approval)",
        },
        {
          tableHeader: srCardHeader?.MissedActivities,
          tableData: "",
          tableDataKey: "MissedActivity",
          Title: "My Missed Activities In Previous 7 Days",
        },
        {
          tableHeader: srCardHeader?.Entity,
          tableData: "",
          tableDataKey: "EntityRequest",
          iscustom: true,
          Title: "Entity Request",
        },
        {
          tableHeader: srCardHeader?.settledquantity,
          tableData: "",
          tableDataKey: "settledquantity",
          iscustom: true,
          Title: `Self Inventory - ${
            dashboardData?.settledquantity?.[0]?.selfInventory ?? ""
          }`,
        },
      ],
      "DASHBOARD AM": [
        {
          tableHeader: srCardHeader?.Coverage,
          tableData: "",
          tableDataKey: "Coverage Plan",
          Title: "My Coverage Plan For Next 7 Days",
        },
        {
          tableHeader: srCardHeader?.BookShelfAm,
          tableData: "",
          tableDataKey: "BookRequests",
          Title: "Book Shelf (Pending For Approval)",
        },
        {
          tableHeader: srCardHeader?.AMMissedActivities,
          tableData: "",
          tableDataKey: "MissedActivity",
          Title: "My Missed Activity in previous 7 days",
        },
        {
          tableHeader: approvependingrequest,
          tableData: "",
          tableDataKey: "ApprovePendingRequest",
          Title: "Approval Pending Request",
          IsDivSeparater: true,
        },
        {
          tableHeader: srCardHeader?.teamsactivity,
          tableData: "",
          tableDataKey: "TeamsActivity",
          Title: "Team's Activities for previous 7 days",
        },
        {
          tableHeader: srCardHeader?.Entity,
          tableData: "",
          tableDataKey: "EntityRequest",
          Title: "Entity Requests",
        },
        {
          tableHeader: srCardHeader?.teamsCoverage,
          tableData: "",
          tableDataKey: "TeamsCoverage",
          Title: "TEAM'S Coverage Plan for next 7 days",
          IsDivSeparater: true,
        },
      ],
      "DASHBOARD RM": [
        {
          tableHeader: srCardHeader?.Coverage,
          tableData: "",
          tableDataKey: "Coverage Plan",
          Title: "My Coverage Plan For Next 7 Days",
        },
        {
          tableHeader: srCardHeader?.BookShelfAm,
          tableData: "",
          tableDataKey: "BookRequests",
          Title: "Book Shelf (Pending For Approval)",
        },
        {
          tableHeader: srCardHeader?.AMMissedActivities,
          tableData: "",
          tableDataKey: "MissedActivity",
          Title: "My Missed Activity in previous 7 days",
        },
        {
          tableHeader: approvependingrequest,
          tableData: "",
          tableDataKey: "ApprovePendingRequest",
          Title: "Approval Pending Request",
          IsDivSeparater: true,
        },
        {
          tableHeader: srCardHeader?.teamsactivity,
          tableData: "",
          tableDataKey: "TeamsActivity",
          Title: "Team's Activities for previous 7 days",
        },
        {
          tableHeader: srCardHeader?.Entity,
          tableData: "",
          tableDataKey: "EntityRequest",
          Title: "Entity Requests",
        },
        {
          tableHeader: srCardHeader?.teamsCoverage,
          tableData: "",
          tableDataKey: "TeamsCoverage",
          Title: "TEAM'S Coverage Plan for next 7 days",
          IsDivSeparater: true,
        },
        {
          tableHeader: srCardHeader?.settledquantity,
          tableData: "",
          tableDataKey: "settledquantity",
          Title: "Self Inventory (Pending For Settlement)",
          IsDivSeparater: false,
        },
      ],
      "DASHBOARD FULFILLMENT": [
        {
          tableHeader: srCardHeader?.Coverage,
          tableData: "",
          tableDataKey: "Coverage Plan",
          Title: "My Coverage Plan For Next 7 Days",
          tabData: [
            {
              name: "Requested",
              Value: "Requested",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA,
              tabValue: 1,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              actionTabData: [
                {
                  name: "Approve",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 2,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Reject",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: -1,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                  },
                },
                {
                  name: "Back Order",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 5,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                  },
                },
              ],
            },
            {
              name: "Rejected",
              Value: "Rejected",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA,
              tabValue: -1,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              actionTabData: [
                {
                  name: "Approve",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 2,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Back Order",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 5,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                  },
                },
              ],
            },
            {
              name: "BackOrders",
              Value: "BackOrders",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA,
              tabValue: 5,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              actionTabData: [
                {
                  name: "Approve",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 2,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Reject",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: -1,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                  },
                },
              ],
            },
            {
              name: "Approved",
              Value: "Approved",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA,
              tabValue: 2,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
            },
            {
              name: "Shipped",
              Value: "Shipped",
              isSearchDataBase: true,
              tableHeader:
                srCardHeader?.DashboardFullFillmentTabRequestedShipped,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA_SHIPPED,
              tabValue: 6,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              downloadData: {
                isDownload: true,
                downloadUrl: DASHBOARD_FULLFILLMENT_DOWNLOAD_URL,
              },
            },
          ],
          isTabBase: true,
        },
      ],
      WAREHOUSE: [
        {
          tableHeader: srCardHeader?.Coverage,
          tableData: "",
          tableDataKey: "Coverage Plan",
          Title: "My Coverage Plan For Next 7 Days",
          tabData: [
            {
              name: "Approved",
              Value: "Approved",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardWareHouseApprovedTableData,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA,
              tabValue: 2,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              actionTabData: [
                {
                  name: "Dispatch",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 3,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
              ],
            },
            {
              name: "Dispatched",
              Value: "Dispatched",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardWareHouseDispatchTableData,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA,
              isEditable: true,
              isEditableIndex: 0,
              tabValue: 3,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              actionTabData: [
                {
                  name: "Ship",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 6,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    shipmentNumbers: "shipmentNumbers",
                  },
                },
              ],
            },
            {
              name: "Shipped",
              Value: "Shipped",
              isSearchDataBase: true,
              tableHeader:
                srCardHeader?.DashboardFullFillmentTabRequestedShipped,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA_SHIPPED,
              tabValue: 6,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              downloadData: {
                isDownload: true,
                downloadUrl: DASHBOARD_FULLFILLMENT_DOWNLOAD_URL,
              },
              isPrintDetails: true,
              isPrintCoverLetter: true,
            },
          ],
          isTabBase: true,
        },
      ],
      "DASHBOARD MARKETING": [
        {
          tableHeader: srCardHeader?.Coverage,
          tableData: "",
          tableDataKey: "DASHBOARD MARKETING",
          Title: "DASHBOARD MARKETING",
          tabData: [
            {
              name: "Contacts",
              Value: "Requested",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: COUNTRY_REP_WISE_TERRITORY_DATA,
              Method: "get",
              tabValue: 1,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              settableValue: "regions",
              resetableValue: {
                state: [],
                universityType: [],
                university: [],
                instituteType: [],
                institute: [],
                departMent: [],
                contactType: [],
                contacts: [],
              },
              actionTabData: [
                {
                  name: "Region:",
                  Url: GET_STATES_BY_REGION,
                  actionValue: 2,
                  settableValue: "state",
                  visiblevalue: "regions",
                  optionLable: "region",
                  optionValue: "region",
                  checkingValue: "regionID",
                  resetableValue: {
                    // state: [],
                    universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    regionId: "regions",
                  },
                },
                {
                  name: "State:",
                  Url: GET_UNIV_TYPES_BY_STATES,
                  actionValue: -1,
                  settableValue: "universityType",
                  visiblevalue: "state",
                  optionLable: "stateName",
                  optionValue: "stateId",
                  checkingValue: "stateId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    stateIds: "state",
                  },
                },
                {
                  name: "University Type:",
                  Url: GET_UNIV_BY_UNIV_TYPES,
                  actionValue: -1,
                  settableValue: "university",
                  visiblevalue: "universityType",
                  optionLable: "code",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    stateIds: "state",
                    univTypes: "universityType",
                  },
                },
                {
                  name: "University:",
                  Url: GET_INST_TYPE_BY_UNIV,
                  actionValue: -1,
                  settableValue: "instituteType",
                  visiblevalue: "university",
                  optionLable: "instName",
                  optionValue: "instId",
                  checkingValue: "instId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instTypes: "university",
                    // univTypes: "universityType",
                  },
                },
                {
                  name: "Institute Type:",
                  Url: GET_INST__BY_INST_TYPE,
                  actionValue: -1,
                  settableValue: "institute",
                  visiblevalue: "instituteType",
                  optionLable: "code",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    univIds: "university",
                    instTypes: "instituteType",
                  },
                },
                {
                  name: "Institute:",
                  Url: GET_DEPT_BY_INST,
                  actionValue: -1,
                  settableValue: "departMent",
                  visiblevalue: "institute",
                  optionLable: "instName",
                  optionValue: "instId",
                  checkingValue: "instId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instId: "institute",
                  },
                },
                {
                  name: "Department:",
                  Url: GET_DEPT_BY_INST,
                  isNonApi: true,
                  preData: [
                    { id: "Pr", label: "Professor", value: "Professor" },
                    { id: "P", label: "Principal", value: "Principal" },
                    { id: "L", label: "Librarian", value: "Librarian" },
                    { id: "D", label: "Director", value: "Director" },
                  ],
                  actionValue: -1,
                  settableValue: "contactType",
                  visiblevalue: "departMent",
                  optionLable: "deptName",
                  optionValue: "deptID",
                  checkingValue: "deptID",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instId: "institute",
                  },
                },
                {
                  name: "Contact Type:",
                  Url: GET_MARKETING_CONTACTS,
                  actionValue: -1,
                  settableValue: "contacts",
                  visiblevalue: "contactType",
                  optionLable: "label",
                  optionValue: "id",
                  checkingValue: "id",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },
                  apiBasedBodyCondition: {
                    0: { instIds: "university" },
                    1: { instIds: "institute" }, //institute
                  },
                  apiBodyData: {
                    instIds: "university",
                    deptIds: "departMent",
                    contTypes: "contactType",
                  },
                },
                {
                  name: "Contacts:",
                  Url: GET_MARKETING_CONTACTS,
                  actionValue: -1,
                  isnotSettable: true,
                  settableValue: "no",
                  visiblevalue: "contacts",
                  optionLable: "profName",
                  optionValue: "profId",
                  checkingValue: "profId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },

                  apiBodyData: {
                    // instIds: "university",
                    deptIds: "departMent",
                    contTypes: "contactType",
                  },
                },
              ],
              additionalTabData: [
                {
                  name: "University Only",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 0,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Institute Only",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 1,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Both",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 2,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
              ],
            },
            {
              name: "Channel Partners",
              Value: "channelpartners",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              Method: "get",
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: GET_CHANNEL_PARTNER_LEVEL_1,
              ishideThird: false,
              // Api: COUNTRY_REP_WISE_TERRITORY_DATA,
              Method: "get",
              tabValue: 1,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              settableValue: "channelpartner_1",
              resetableValue: {
                channelpartner_2: [],
                contacts: [],
              },
              actionTabData: [
                {
                  name: "Channel Partner Level 1:",
                  Url: GET_CHANNEL_PARTNER_LEVEL_2,
                  settableValue: "channelpartner_2",
                  visiblevalue: "channelpartner_1",
                  optionLable: "description",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // university: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    regionId: "regions",
                  },
                },
                // {
                //   name: "Channel Partner Level 2:",
                //   Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                //   actionValue: 5,
                //   apiBodyData: {
                //     action: "action",
                //     bookRequestId: "bookRequestId",
                //   },
                // },
                {
                  name: "Channel Partner Level 2:",
                  Url: GET_MARKETING_CHANNEL_PARTNER_CONTACT,
                  actionValue: 2,
                  settableValue: "contacts",
                  visiblevalue: "channelpartner_2",
                  optionLable: "description",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // university: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },
                  apiBodyData: {
                    level1: "channelpartner_1",
                    level2: "channelpartner_2",
                  },
                },
                {
                  name: "Contacts",
                  actionValue: 2,
                  Method: "get",
                  settableValue: "contacts",
                  isnotSettable: true,
                  visiblevalue: "contacts",
                  optionLable: "contPerson",
                  optionValue: "distID",
                  checkingValue: "distID",
                  isDifferentiate: true,
                  DifferentiateBodyData: {
                    "": {
                      isSeparate: true,
                      first: "contPerson",
                      second: "orgName",
                    },
                    Ph: "phoneNumber",
                    Email: "email",
                  },
                  resetableValue: {
                    // state: [],
                    universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    level1: "channelpartner_1",
                    level2: "channelpartner_2",
                  },
                },
              ],
            },
            {
              name: "Internal Employees",
              Value: "internalemployees",
              Api: COUNTRY_REP_WISE_TERRITORY_DATA,
              Method: "get",
              tabValue: 1,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              settableValue: "regions",
              ishideThird: true,
              resetableValue: {
                usercategory: [],
                contacts: [],
              },
              actionTabData: [
                {
                  name: "Region",
                  Url: USERCATEGORY,
                  actionValue: 2,
                  settableValue: "usercategory",
                  visiblevalue: "regions",
                  optionLable: "region",
                  optionValue: "region",
                  checkingValue: "regionID",
                  resetableValue: {
                    contacts: [],
                  },
                  apiBodyData: {
                    regionId: "regions",
                  },
                },
                {
                  name: "User Category",
                  Url: GET_INTERNAL_EMPLOYEE_CONTACTS,
                  actionValue: 2,
                  settableValue: "contacts",
                  visiblevalue: "usercategory",
                  optionLable: "userCategoryType",
                  optionValue: "userCategoryID",
                  checkingValue: "userCategoryType",
                  resetableValue: {},
                  apiBodyData: {
                    regionId: "regions",
                    userCategory: "usercategory",
                  },
                },
                {
                  name: "Contacts",
                  name: "Contacts",
                  actionValue: 2,
                  settableValue: "contacts",
                  isnotSettable: true,
                  visiblevalue: "contacts",
                  optionLable: "contPerson",
                  optionValue: "userID",
                  checkingValue: "userID",
                  isDifferentiate: true,
                  DifferentiateBodyData: {
                    "": "fullName",
                    Ph: "contNum",
                    Email: "emailID",
                  },
                  resetableValue: {
                    // state: [],
                    universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    level1: "channelpartner_1",
                    level2: "channelpartner_2",
                  },
                },
              ],
            },
            {
              name: "Custom",
              Value: "custom",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA,
              tabValue: 2,
              isCustomContainerDesign: true,
              ishideThird: true,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
            },
            {
              name: "Custom University/Institute",
              Value: "custom-university-institute",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: COUNTRY_REP_WISE_TERRITORY_DATA,
              Method: "get",
              tabValue: 2,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              resetableValue: {
                state: [],
                universityType: [],
                university: [],
                instituteType: [],
                institute: [],
                departMent: [],
                contactType: [],
                contacts: [],
              },
              actionTabData: [
                {
                  name: "Region:",
                  Url: GET_STATES_BY_REGION,
                  actionValue: 2,
                  settableValue: "state",
                  visiblevalue: "regions",
                  optionLable: "region",
                  optionValue: "region",
                  checkingValue: "regionID",
                  resetableValue: {
                    // state: [],
                    universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    regionId: "regions",
                  },
                },
                {
                  name: "State:",
                  Url: GET_UNIV_TYPES_BY_STATES,
                  actionValue: -1,
                  settableValue: "universityType",
                  visiblevalue: "state",
                  optionLable: "stateName",
                  optionValue: "stateId",
                  checkingValue: "stateId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    stateIds: "state",
                  },
                },
                {
                  name: "University Type:",
                  Url: GET_UNIV_BY_UNIV_TYPES,
                  actionValue: -1,
                  settableValue: "university",
                  visiblevalue: "universityType",
                  optionLable: "code",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    stateIds: "state",
                    univTypes: "universityType",
                  },
                },
                {
                  name: "University:",
                  Url: GET_INST_TYPE_BY_UNIV,
                  actionValue: -1,
                  settableValue: "instituteType",
                  visiblevalue: "university",
                  optionLable: "instName",
                  optionValue: "instId",
                  checkingValue: "instId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instTypes: "university",
                    // univTypes: "universityType",
                  },
                },
                {
                  name: "Institute Type:",
                  Url: GET_INST__BY_INST_TYPE,
                  actionValue: -1,
                  settableValue: "institute",
                  visiblevalue: "instituteType",
                  optionLable: "code",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    univIds: "university",
                    instTypes: "instituteType",
                  },
                },
                {
                  name: "Institute:",
                  Url: GET_DEPT_BY_INST,
                  actionValue: -1,
                  settableValue: "departMent",
                  visiblevalue: "institute",
                  optionLable: "instName",
                  optionValue: "instId",
                  checkingValue: "instId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instId: "institute",
                  },
                },
                {
                  name: "Department:",
                  Url: GET_DEPT_BY_INST,
                  isNonApi: true,
                  preData: [
                    { id: "Pr", label: "Professor", value: "Professor" },
                    { id: "P", label: "Principal", value: "Principal" },
                    { id: "L", label: "Librarian", value: "Librarian" },
                    { id: "D", label: "Director", value: "Director" },
                  ],
                  actionValue: -1,
                  settableValue: "contactType",
                  visiblevalue: "departMent",
                  optionLable: "deptName",
                  optionValue: "deptID",
                  checkingValue: "deptID",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instId: "institute",
                  },
                },
                {
                  name: "Contact Type:",
                  Url: GET_MARKETING_CONTACTS,
                  actionValue: -1,
                  settableValue: "contacts",
                  visiblevalue: "contactType",
                  optionLable: "label",
                  optionValue: "id",
                  checkingValue: "id",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },
                  apiBasedBodyCondition: {
                    0: { instIds: "university" },
                    1: { instIds: "institute" }, //institute
                  },
                  apiBodyData: {
                    instIds: "university",
                    deptIds: "departMent",
                    contTypes: "contactType",
                  },
                },
                {
                  name: "Contacts:",
                  Url: GET_MARKETING_CONTACTS,
                  actionValue: -1,
                  isnotSettable: true,
                  settableValue: "no",
                  visiblevalue: "contacts",
                  optionLable: "profName",
                  optionValue: "profId",
                  checkingValue: "profId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },

                  apiBodyData: {
                    // instIds: "university",
                    deptIds: "departMent",
                    contTypes: "contactType",
                  },
                },
              ],
              additionalTabData: [
                {
                  name: "University Only",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 0,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Institute Only",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 1,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Both",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 2,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
              ],
            },
          ],
          isTabBase: true,
          isMultiSelectContainer: true,
        },
      ],
      "MARKETING ADDITIONAL": [
        {
          tableHeader: srCardHeader?.Coverage,
          tableData: "",
          tableDataKey: "DASHBOARD MARKETING",
          Title: "DASHBOARD MARKETING",
          tabData: [
            {
              name: "Contacts",
              Value: "Requested",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: COUNTRY_REP_WISE_TERRITORY_DATA,
              Method: "get",
              tabValue: 1,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              settableValue: "regions",
              resetableValue: {
                state: [],
                universityType: [],
                university: [],
                instituteType: [],
                institute: [],
                departMent: [],
                contactType: [],
                contacts: [],
              },
              actionTabData: [
                {
                  name: "Region:",
                  Url: GET_STATES_BY_REGION,
                  actionValue: 2,
                  settableValue: "state",
                  visiblevalue: "regions",
                  optionLable: "region",
                  optionValue: "region",
                  checkingValue: "regionID",
                  resetableValue: {
                    // state: [],
                    universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    regionId: "regions",
                  },
                },
                {
                  name: "State:",
                  Url: GET_UNIV_TYPES_BY_STATES,
                  actionValue: -1,
                  settableValue: "universityType",
                  visiblevalue: "state",
                  optionLable: "stateName",
                  optionValue: "stateId",
                  checkingValue: "stateId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    stateIds: "state",
                  },
                },
                {
                  name: "University Type:",
                  Url: GET_UNIV_BY_UNIV_TYPES,
                  actionValue: -1,
                  settableValue: "university",
                  visiblevalue: "universityType",
                  optionLable: "code",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    stateIds: "state",
                    univTypes: "universityType",
                  },
                },
                {
                  name: "University:",
                  Url: GET_INST_TYPE_BY_UNIV,
                  actionValue: -1,
                  settableValue: "instituteType",
                  visiblevalue: "university",
                  optionLable: "instName",
                  optionValue: "instId",
                  checkingValue: "instId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instTypes: "university",
                    // univTypes: "universityType",
                  },
                },
                {
                  name: "Institute Type:",
                  Url: GET_INST__BY_INST_TYPE,
                  actionValue: -1,
                  settableValue: "institute",
                  visiblevalue: "instituteType",
                  optionLable: "code",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    univIds: "university",
                    instTypes: "instituteType",
                  },
                },
                {
                  name: "Institute:",
                  Url: GET_DEPT_BY_INST,
                  actionValue: -1,
                  settableValue: "departMent",
                  visiblevalue: "institute",
                  optionLable: "instName",
                  optionValue: "instId",
                  checkingValue: "instId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instId: "institute",
                  },
                },
                {
                  name: "Department:",
                  Url: GET_DEPT_BY_INST,
                  isNonApi: true,
                  preData: [
                    { id: "Pr", label: "Professor", value: "Professor" },
                    { id: "P", label: "Principal", value: "Principal" },
                    { id: "L", label: "Librarian", value: "Librarian" },
                    { id: "D", label: "Director", value: "Director" },
                  ],
                  actionValue: -1,
                  settableValue: "contactType",
                  visiblevalue: "departMent",
                  optionLable: "deptName",
                  optionValue: "deptID",
                  checkingValue: "deptID",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instId: "institute",
                  },
                },
                {
                  name: "Contact Type:",
                  Url: GET_MARKETING_CONTACTS,
                  actionValue: -1,
                  settableValue: "contacts",
                  visiblevalue: "contactType",
                  optionLable: "label",
                  optionValue: "id",
                  checkingValue: "id",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },
                  apiBasedBodyCondition: {
                    0: { instIds: "university" },
                    1: { instIds: "institute" }, //institute
                  },
                  apiBodyData: {
                    instIds: "university",
                    deptIds: "departMent",
                    contTypes: "contactType",
                  },
                },
                {
                  name: "Contacts:",
                  Url: GET_MARKETING_CONTACTS,
                  actionValue: -1,
                  isnotSettable: true,
                  settableValue: "no",
                  visiblevalue: "contacts",
                  optionLable: "profName",
                  optionValue: "profId",
                  checkingValue: "profId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },

                  apiBodyData: {
                    // instIds: "university",
                    deptIds: "departMent",
                    contTypes: "contactType",
                  },
                },
              ],
              additionalTabData: [
                {
                  name: "University Only",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 0,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Institute Only",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 1,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Both",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 2,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
              ],
            },
            {
              name: "Channel Partners",
              Value: "channelpartners",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              Method: "get",
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: GET_CHANNEL_PARTNER_LEVEL_1,
              ishideThird: false,
              // Api: COUNTRY_REP_WISE_TERRITORY_DATA,
              Method: "get",
              tabValue: 1,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              settableValue: "channelpartner_1",
              resetableValue: {
                channelpartner_2: [],
                contacts: [],
              },
              actionTabData: [
                {
                  name: "Channel Partner Level 1:",
                  Url: GET_CHANNEL_PARTNER_LEVEL_2,
                  settableValue: "channelpartner_2",
                  visiblevalue: "channelpartner_1",
                  optionLable: "description",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // university: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    regionId: "regions",
                  },
                },
                // {
                //   name: "Channel Partner Level 2:",
                //   Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                //   actionValue: 5,
                //   apiBodyData: {
                //     action: "action",
                //     bookRequestId: "bookRequestId",
                //   },
                // },
                {
                  name: "Channel Partner Level 2:",
                  Url: GET_MARKETING_CHANNEL_PARTNER_CONTACT,
                  actionValue: 2,
                  settableValue: "contacts",
                  visiblevalue: "channelpartner_2",
                  optionLable: "description",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // university: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },
                  apiBodyData: {
                    level1: "channelpartner_1",
                    level2: "channelpartner_2",
                  },
                },
                {
                  name: "Contacts",
                  actionValue: 2,
                  Method: "get",
                  settableValue: "contacts",
                  isnotSettable: true,
                  visiblevalue: "contacts",
                  optionLable: "contPerson",
                  optionValue: "distID",
                  checkingValue: "distID",
                  isDifferentiate: true,
                  DifferentiateBodyData: {
                    "": {
                      isSeparate: true,
                      first: "contPerson",
                      second: "orgName",
                    },
                    Ph: "phoneNumber",
                    Email: "email",
                  },
                  resetableValue: {
                    // state: [],
                    universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    level1: "channelpartner_1",
                    level2: "channelpartner_2",
                  },
                },
              ],
            },
            {
              name: "Internal Employees",
              Value: "internalemployees",
              Api: COUNTRY_REP_WISE_TERRITORY_DATA,
              Method: "get",
              tabValue: 1,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              settableValue: "regions",
              ishideThird: true,
              resetableValue: {
                usercategory: [],
                contacts: [],
              },
              actionTabData: [
                {
                  name: "Region",
                  Url: USERCATEGORY,
                  actionValue: 2,
                  settableValue: "usercategory",
                  visiblevalue: "regions",
                  optionLable: "region",
                  optionValue: "region",
                  checkingValue: "regionID",
                  resetableValue: {
                    contacts: [],
                  },
                  apiBodyData: {
                    regionId: "regions",
                  },
                },
                {
                  name: "User Category",
                  Url: GET_INTERNAL_EMPLOYEE_CONTACTS,
                  actionValue: 2,
                  settableValue: "contacts",
                  visiblevalue: "usercategory",
                  optionLable: "userCategoryType",
                  optionValue: "userCategoryID",
                  checkingValue: "userCategoryType",
                  resetableValue: {},
                  apiBodyData: {
                    regionId: "regions",
                    userCategory: "usercategory",
                  },
                },
                {
                  name: "Contacts",
                  name: "Contacts",
                  actionValue: 2,
                  settableValue: "contacts",
                  isnotSettable: true,
                  visiblevalue: "contacts",
                  optionLable: "contPerson",
                  optionValue: "userID",
                  checkingValue: "userID",
                  isDifferentiate: true,
                  DifferentiateBodyData: {
                    "": "fullName",
                    Ph: "contNum",
                    Email: "emailID",
                  },
                  resetableValue: {
                    // state: [],
                    universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    level1: "channelpartner_1",
                    level2: "channelpartner_2",
                  },
                },
              ],
            },
            {
              name: "Custom",
              Value: "custom",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: DASHBOARD_FULLFILLMENT_TAB_DATA,
              tabValue: 2,
              isCustomContainerDesign: true,
              ishideThird: true,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
            },
            {
              name: "Custom University/Institute",
              Value: "custom-university-institute",
              isSearchDataBase: true,
              tableHeader: srCardHeader?.DashboardFullFillmentTabRequested,
              insideTableHeader:
                srCardHeader?.DashboardFullFillmentInsideTabRequested,
              Api: COUNTRY_REP_WISE_TERRITORY_DATA,
              Method: "get",
              tabValue: 2,
              insideTabUrl: DASHBOARD_FULLFILLMENT_INSIDE_TAB_DATA,
              resetableValue: {
                state: [],
                universityType: [],
                university: [],
                instituteType: [],
                institute: [],
                departMent: [],
                contactType: [],
                contacts: [],
              },
              actionTabData: [
                {
                  name: "Region:",
                  Url: GET_STATES_BY_REGION,
                  actionValue: 2,
                  settableValue: "state",
                  visiblevalue: "regions",
                  optionLable: "region",
                  optionValue: "region",
                  checkingValue: "regionID",
                  resetableValue: {
                    // state: [],
                    universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    regionId: "regions",
                  },
                },
                {
                  name: "State:",
                  Url: GET_UNIV_TYPES_BY_STATES,
                  actionValue: -1,
                  settableValue: "universityType",
                  visiblevalue: "state",
                  optionLable: "stateName",
                  optionValue: "stateId",
                  checkingValue: "stateId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    university: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    stateIds: "state",
                  },
                },
                {
                  name: "University Type:",
                  Url: GET_UNIV_BY_UNIV_TYPES,
                  actionValue: -1,
                  settableValue: "university",
                  visiblevalue: "universityType",
                  optionLable: "code",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    stateIds: "state",
                    univTypes: "universityType",
                  },
                },
                {
                  name: "University:",
                  Url: GET_INST_TYPE_BY_UNIV,
                  actionValue: -1,
                  settableValue: "instituteType",
                  visiblevalue: "university",
                  optionLable: "instName",
                  optionValue: "instId",
                  checkingValue: "instId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instTypes: "university",
                    // univTypes: "universityType",
                  },
                },
                {
                  name: "Institute Type:",
                  Url: GET_INST__BY_INST_TYPE,
                  actionValue: -1,
                  settableValue: "institute",
                  visiblevalue: "instituteType",
                  optionLable: "code",
                  optionValue: "kcid",
                  checkingValue: "kcid",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    univIds: "university",
                    instTypes: "instituteType",
                  },
                },
                {
                  name: "Institute:",
                  Url: GET_DEPT_BY_INST,
                  actionValue: -1,
                  settableValue: "departMent",
                  visiblevalue: "institute",
                  optionLable: "instName",
                  optionValue: "instId",
                  checkingValue: "instId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instId: "institute",
                  },
                },
                {
                  name: "Department:",
                  Url: GET_DEPT_BY_INST,
                  isNonApi: true,
                  preData: [
                    { id: "Pr", label: "Professor", value: "Professor" },
                    { id: "P", label: "Principal", value: "Principal" },
                    { id: "L", label: "Librarian", value: "Librarian" },
                    { id: "D", label: "Director", value: "Director" },
                  ],
                  actionValue: -1,
                  settableValue: "contactType",
                  visiblevalue: "departMent",
                  optionLable: "deptName",
                  optionValue: "deptID",
                  checkingValue: "deptID",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    contacts: [],
                  },
                  apiBodyData: {
                    instId: "institute",
                  },
                },
                {
                  name: "Contact Type:",
                  Url: GET_MARKETING_CONTACTS,
                  actionValue: -1,
                  settableValue: "contacts",
                  visiblevalue: "contactType",
                  optionLable: "label",
                  optionValue: "id",
                  checkingValue: "id",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },
                  apiBasedBodyCondition: {
                    0: { instIds: "university" },
                    1: { instIds: "institute" }, //institute
                  },
                  apiBodyData: {
                    instIds: "university",
                    deptIds: "departMent",
                    contTypes: "contactType",
                  },
                },
                {
                  name: "Contacts:",
                  Url: GET_MARKETING_CONTACTS,
                  actionValue: -1,
                  isnotSettable: true,
                  settableValue: "no",
                  visiblevalue: "contacts",
                  optionLable: "profName",
                  optionValue: "profId",
                  checkingValue: "profId",
                  resetableValue: {
                    // state: [],
                    // universityType: [],
                    // universiTy: [],
                    // instituteType: [],
                    // institute: [],
                    // departMent: [],
                    // contactType: [],
                    // contacts: [],
                  },

                  apiBodyData: {
                    // instIds: "university",
                    deptIds: "departMent",
                    contTypes: "contactType",
                  },
                },
              ],
              additionalTabData: [
                {
                  name: "University Only",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 0,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Institute Only",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 1,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
                {
                  name: "Both",
                  Url: DASHBOARD_FULLFILLMENT_ACTION_API,
                  actionValue: 2,
                  apiBodyData: {
                    action: "action",
                    bookRequestId: "bookRequestId",
                    copiesRequested: "requested",
                    bookIds: "bookId",
                  },
                },
              ],
            },
          ],
          isTabBase: true,
          isMultiSelectContainer: true,
        },
      ],
    };

    // Set the new permissions based on any dynamic logic
    setDashboardPermission(newDashboardPermission);
  }, [permissions]); // Dependency on permissions

  return dashboardPermission;
};

export default useDashboardPermission;
