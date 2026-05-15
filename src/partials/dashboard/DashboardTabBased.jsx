import React, { Fragment, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
  COMMON_API_PUT_FUNCTION,
} from "../../utils/Services/apifunction";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import CustomPagination from "../../components/Common/CustomPagination";
import SearchBar from "../../components/Common/SearchBar";
import DashboardCard07 from "./DashboardCard07";
import WordWrapEllipse from "../../components/Common/WordWrapEllipse";
import { toast } from "react-toastify";
import DownloadIcon from "@mui/icons-material/Download";
import { Tooltip } from "@mui/material";
import DateRangePickerComponent from "./DateRangePicker";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../components/Common/Buttons/Default";
import SpinnerLoader from "../../components/Common/Spinner";
import {
  GET_MARKETING_GENERATED_LABELS,
  DOWNLOAD_CUSTOM_SAMPLE,
  COMPOSE_SMS,
  GET_MARKETING_APPROVED_LABLES,
} from "../../utils/Services/apiroutes";
import { Formik, Form, FieldArray } from "formik";
import FormControl from "../../components/Common/Controls/FormControl";
import moment from "moment";
import TextError from "../../components/Common/Controls/Errors";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import ActionSendEmail from "../../components/Action/ActionSendEmail";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
const DashboardTabBased = ({ ...props }) => {
  const { TabDetails } = props;
  const params = useParams();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState();
  const [error, seterror] = useState({});
  const [expanedRowIndex, setExpandedRowIndex] = useState([]);
  const [selectedInsideTabData, setSelectedInsideTabData] = useState({
    selectedrow: [],
    selectedId: [],
  });
  const [titles, setTitles] = useState([""]);
  const [formdata, setformdata] = useState({
    radio: 2,
    radio2: 3,
    subject: "Greeting From Cengage India.",
    namelable: "Greeting From Cengage India.",
    lableSalutation: "To Professor",
  });
  const [openExportTab, setopenExportTab] = useState(false);
  const [loading, setisloading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(true);
  const [checkedData, setcheckedData] = useState({}); //for Checking the value of marketing dashboard selected tab
  const [checkedloading, setcheckedLoading] = useState();
  const [selectedChecked, setSelectedChecked] = useState({});
  const [tableData, setTableData] = useState({
    tableHeaders: [],
    data: [],
    endDate: moment().format("YYYY-MM-DD"),
    startDate: moment().subtract(90, "days").format("YYYY-MM-DD"),
  });
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state.auth);
  const DynamicParentHeader = [
    [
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
      {
        title: "Requested By",
        key: "userFirstName",
        accessor: "userFirstName",
      },
      {
        title: "Shipment No.",
        key: "srno",

        Cell: (row, index) => (
          <div>
            <input
              type="text"
              value={tableData?.data?.object[index]?.shipmentNumbers || ""}
              onChange={(e) => {
                setTableData((prev) => ({
                  ...prev,
                  data: {
                    ...prev?.data,
                    object: prev?.data?.object.map((item, idx) =>
                      idx === index
                        ? { ...item, shipmentNumbers: e.target.value }
                        : item
                    ),
                  },
                }));
              }}
            />
          </div>
        ),
      },
    ],
  ];
  const DashboardFullFillmentInsideTabRequested = [
    // Dynamically add the checkbox column if the user does not have "WAREHOUSE" permission
    ...(permissions?.includes("WAREHOUSE") && selectedTab === "Shipped"
      ? []
      : [
          {
            title: "",
            key: "bookisbn",
            Cell: (row, index) => {
              return (
                <Fragment>
                  <input
                    type="checkbox"
                    checked={selectedInsideTabData?.selectedId?.includes(
                      row?.bookRequestId
                    )}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedInsideTabData((prev) => ({
                          ...prev,
                          selectedrow: [...prev.selectedrow, row],
                          selectedId: [...prev.selectedId, row?.bookRequestId],
                        }));
                      } else {
                        setSelectedInsideTabData((prev) => ({
                          ...prev,
                          selectedrow: prev.selectedrow.filter(
                            (selectedRow) => selectedRow !== row
                          ),
                          selectedId: prev.selectedId.filter(
                            (id) => id !== row?.bookRequestId
                          ),
                        }));
                      }
                    }}
                  />
                </Fragment>
              );
            },
          },
        ]),
    // Static columns
    // {
    //   title: "",
    //   key: "bookisbn",
    //   Cell: (row, index) => {
    //     return (
    //       <Fragment>
    //         <input
    //           type="checkbox"
    //           checked={selectedInsideTabData?.selectedId?.includes(
    //             row?.bookRequestId
    //           )}
    //           onChange={(e) => {
    //             if (e.target.checked) {
    //               setSelectedInsideTabData((prev) => ({
    //                 ...prev,
    //                 selectedrow: [...prev.selectedrow, row],
    //                 selectedId: [...prev.selectedId, row?.bookRequestId],
    //               }));
    //             } else {
    //               setSelectedInsideTabData((prev) => ({
    //                 ...prev,
    //                 selectedrow: prev.selectedrow.filter(
    //                   (selectedRow) => selectedRow !== row
    //                 ),
    //                 selectedId: prev.selectedId.filter(
    //                   (id) => id !== row?.bookRequestId
    //                 ),
    //               }));
    //             }
    //           }}
    //         />
    //       </Fragment>
    //     );
    //   },
    // },
    {
      title: "Book ISBN",
      key: "isbn",
      accessor: "isbn",
    },
    {
      title: "Author",
      key: "author",
      accessor: "author",
    },
    {
      title: "Title",
      key: "title",
      accessor: "title",
      Cell: (row, index) => {
        return (
          <Fragment>
            <WordWrapEllipse MaxWidth={"200px"} Text={row?.title} />
          </Fragment>
        );
      },
    },
    {
      title: "Edition",
      key: "edition",
      accessor: "edition",
    },
    {
      title: "Requested",
      key: "requested",
      accessor: "requested",
    },
    {
      title: "Available",
      key: "available",
      accessor: "available",
    },
    {
      title: "Department",
      key: "departmentName",
      accessor: "departmentName",
    },
    {
      title: "Book Category",
      key: "category",
      accessor: "category",
    },
    {
      title: "Date",
      key: "requestedDate",
      accessor: "requestedDate",
    },
  ];

  const getTableData = async ({ data, startIndex = 0, notSelected = true }) => {
    try {
      if (!data?.Api) return;
      if (data?.Method === "get") {
        setcheckedLoading({
          [data.settableValue]: true,
        });
        setcheckedData((prev) => ({
          ...prev,
          ...data.resetableValue,
        }));
        const result = await COMMON_API_GET_FUNCTION({
          UrlPath: data?.Api,
          IsFullReturn: true,
        });
        setcheckedLoading({
          [data.settableValue]: false,
        });
        setcheckedData((prev) => ({
          ...prev,
          [data.settableValue]: result?.data?.object,
          ...data.resetableValue,
        }));
        return;
      }
      setisloading(true);
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: data?.Api,
        Type: "body",
        Data: {
          status: data?.tabValue,
          searchText: tableData?.searchText ?? "",
          startIndex: startIndex,
          rowSize: 10,
          ...(tableData?.selectedTab?.downloadData?.isDownload && {
            startDate: tableData?.startDate,
            endDate: tableData?.endDate,
          }),
        },
        ISRETURNABLE: false,
      });

      setisloading(false);
      setTableData((prev) => ({
        ...prev,
        data: result?.res,
      }));
    } catch (err) {
      toast.error(err.message);
      setcheckedLoading({
        [data.settableValue]: false,
      });
      setTableData((prev) => ({
        ...prev,
        data: [],
      }));
      setisloading(false);
      console.error(err);
    }
  };

  const handleEditEmail = () => {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        <ActionSendEmail
          showHeader={false}
          FromBrowse={true}
          ParentData={formdata}
          SelectedContacts={checkedData?.contacts}
          isCustom={tableData?.selectedTab?.isCustomContainerDesign}
          CustomValue={titles}
          HandleSubmission={() => {
            dispatch(setIsOpen(false));
          }}
          FormDataValue={formdata}
        />
      )
    );
    dispatch(
      setModalData({
        size: 1500,
        data: "value",
        header: "Customize Your Email",
      })
    );
  };

  const handleEditSms = () => {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        <ActionSendEmail
          showHeader={false}
          FromBrowse={true}
          ParentData={formdata}
          SelectedContacts={checkedData?.contacts}
          isCustom={tableData?.selectedTab?.isCustomContainerDesign}
          CustomValue={titles}
          HandleSubmission={() => {
            dispatch(setIsOpen(false));
          }}
          forTemplateid={1}
          FormDataValue={formdata}
        />
      )
    );
    dispatch(
      setModalData({
        size: 1500,
        data: "value",
        header: "Customize Your Sms",
      })
    );
  };
  const downloadBook = async (values, Api) => {
    try {
      const fileType = values;

      // // Determine the appropriate URL path and file type
      const fileExtension = fileType === "excel" ? "xlsx" : "pdf";
      const responseType =
        fileType === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";

      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: Api,
        ISRETURNABLE: false,
        IsBlob: true,
        IsFullReturn: true,
      });

      let fileName = `instituteinfo.${fileExtension}`; // Default file name

      const contentDisposition = response.headers?.get("Content-Disposition");

      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
        if (fileNameMatch && fileNameMatch[1]) {
          fileName = fileNameMatch[1];
        }
      }
      const blob = new Blob([response?.data], { type: responseType });
      const urlObject = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObject;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(urlObject);
    } catch (err) {
      console.error(err);
    }
  };

  const handleTabAction = async (value) => {
    try {
      const result = await COMMON_API_PUT_FUNCTION({
        UrlPath: value.Url,
        TYPE: "body",
        DATA: Object.keys(value?.apiBodyData).reduce((acc, key) => {
          if (key !== "action") {
            acc[key] = selectedInsideTabData?.selectedrow?.map(
              (item) =>
                item?.[value?.apiBodyData?.[key]] ??
                tableData?.data?.object?.find((objItem) =>
                  selectedInsideTabData?.selectedrow?.some(
                    (item) =>
                      objItem?.bookRequestId === item?.validatioBookRequestId &&
                      objItem?.shipmentNumbers
                  )
                )?.shipmentNumbers
            );
          } else {
            acc[key] = value.actionValue;
          }
          return acc;
        }, {}),
      });

      if (result?.res) {
        toast.success(result?.res?.message ?? "");
        getTableData({ data: tableData?.selectedTab });
        setExpandedRowIndex([]);
      }
    } catch (err) {
      toast.error(err.message);
      console.error(err);
    }
  };

  const toggleMenu = (e) => {
    e.stopPropagation();
    setMenuOpen(!menuOpen);
  };

  const handleChange = async ({ value, item }) => {
    setcheckedLoading({
      [item.settableValue]: true,
    });
    try {
      const __data = Object.entries(item?.apiBodyData || {}).reduce(
        (acc, [key, vvalue]) => {
          acc[key] = value[vvalue]?.toString();
          return acc;
        },
        {}
      );

      const __data2 = {
        ...(item?.apiBasedBodyCondition &&
          formdata?.radio === 0 && {
            instIds: value?.university,
          }),
        ...(item?.apiBasedBodyCondition &&
          formdata?.radio === 1 && {
            instIds: value?.institute,
          }),
        ...(item?.apiBasedBodyCondition &&
          formdata?.radio === 2 && {
            instIds: [...value?.institute, ...value?.university],
          }),
        deptIds: value?.departMent,
        contTypes: value?.contactType,
      };
      setcheckedData((prev) => ({
        ...prev,

        ...item?.resetableValue,
      }));

      let result;
      if (!item?.isNonApi) {
        result = await (item?.apiBasedBodyCondition
          ? COMMON_API_POST_FUNCTION
          : COMMON_API_GET_FUNCTION)({
          UrlPath: item?.Url,
          Type: item?.apiBasedBodyCondition ? "body" : "param",
          Data: item?.apiBasedBodyCondition ? { ...__data2 } : { ...__data },

          IsFullReturn: true,
        });
      }

      setcheckedLoading({
        [item.settableValue]: false,
      });
      setcheckedData((prev) => ({
        ...prev,
        [item.settableValue]: item?.isNonApi
          ? item?.preData
          : result?.data?.object,
        ...item?.resetableValue,
      }));
      setSelectedChecked((prev) => ({
        ...prev,
        ...item?.resetableValue,
        [item.settableValue]: [],
      }));
    } catch (err) {
      setcheckedLoading({
        [item.settableValue]: false,
      });
      console.error(err);
      toast.error(err.message ?? "Something Went Wrong");
    }
  };

  const handleComposeSms = async () => {
    try {
      const newFormData = new FormData();

      // Appending form data
      newFormData.append("smsText", formdata?.smstext);
      checkedData?.contacts?.forEach((element) => {
        newFormData.append("contactNumbers", `${element?.profMobile}`);
      });
      if (formdata?.phoneFile) {
        newFormData.append("file", formdata?.phoneFile);
      }

      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: COMPOSE_SMS,
        ContentType: "multipart/form-data",
        Type: "multipart/form-data",
        Data: { newFormData },
      });

      if (result?.res) {
        toast.success(result?.res?.message ?? "Email Sent Successfully");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleScheduleComposeSms = async () => {
    if (!formdata?.scheduledtime) {
      toast.error("Please Selecte the Schedule Time");
      return;
    }
    try {
    } catch (err) {
      console.error(err);
    }
  };

  const handleInputChange = (index, value) => {
    const updatedTitles = [...titles];
    updatedTitles[index] = value;
    setTitles(updatedTitles);
  };

  const addMoreFields = () => {
    setTitles([...titles, ""]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Form Submitted", titles);
  };

  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      getTableData({ data: tableData?.selectedTab });
    }, 1000);
    return () => clearTimeout(delaysearcfun);
  }, [tableData?.searchText, tableData?.startDate, tableData?.endDate]);
  useEffect(() => {
    if (params?.id || TabDetails?.tabData?.[0]?.Value) {
      setSelectedInsideTabData({
        selectedrow: [],
        selectedId: [],
      });
      setSelectedTab(params?.id ?? TabDetails?.tabData?.[0]?.Value);
      getTableData({
        data: params?.id
          ? TabDetails?.tabData?.filter(
              (item) => item?.Value === params?.id
            )?.[0]
          : TabDetails?.tabData?.[0],
      });
      setTableData((prev) => ({
        ...prev,
        selectedTab: params?.id
          ? TabDetails?.tabData?.filter(
              (item) => item?.Value === params?.id
            )?.[0]
          : TabDetails?.tabData?.[0],
      }));
    }
  }, [params?.id]);

  const getCurrentArray = (prev, visiblevalue) => {
    return Array.isArray(prev[visiblevalue]) ? prev[visiblevalue] : [];
  };

  // Logic to handle checked or unchecked state
  const handleCheckedChange = (prev, item, childItem, e) => {
    const currentArray = getCurrentArray(prev, item?.visiblevalue);

    let updatedState;
    if (e.target.checked) {
      updatedState = {
        ...prev,
        [item?.visiblevalue]: [...currentArray, childItem[item?.checkingValue]],
      };
    } else {
      updatedState = {
        ...prev,
        [item?.visiblevalue]: currentArray.filter(
          (__item) => __item !== childItem[item?.checkingValue]
        ),
      };
    }

    // Log the updated state immediately after modification
    !item?.isnotSettable && handleChange({ value: updatedState, item: item });

    return updatedState;
  };
  const handleSelcteDelete = (prev, item, childItem, e, data = []) => {
    const currentArray = getCurrentArray(prev, item?.visiblevalue);

    let updatedState;
    if (e) {
      updatedState = {
        ...prev,
        [item?.visiblevalue]: data,
      };
    } else {
      updatedState = {
        ...prev,
        [item?.visiblevalue]: [],
      };
    }

    // Log the updated state immediately after modification
    !item?.isnotSettable && handleChange({ value: updatedState, item: item });

    return updatedState;
  };

  const handleGenerateLabel = async ({ Type = "pdf" }) => {
    try {
      if (
        formdata?.radio2 === 3 &&
        [...checkedData?.university, ...checkedData?.institute]?.length <= 0
      ) {
        toast.error("Please Select Institute or Universityz");
        return;
      } else if (formdata?.radio2 === 2 && checkedData?.contacts?.length <= 0) {
        toast.error("Please Select Contacts");
        return;
      }
      if (!formdata?.lableSalutation || !formdata?.namelable) {
        !formdata?.lableSalutation &&
          seterror((prev) => ({
            ...prev,
            lableSalutation: "Salutation is required",
          }));
        !formdata?.namelable &&
          seterror((prev) => ({
            ...prev,
            namelable: "Name of Label is required",
          }));

        return;
      }
      const _data = {
        typeOfRequest: 1,
        needPhone: formdata?.checkedvalue ?? false,
        needEmail: formdata?.checkedvalue2 ?? false,
        ids:
          formdata?.radio2 === 3
            ? [...checkedData?.university, ...checkedData?.institute]?.map(
                (item) => Number(item?.instId)
              )
            : checkedData?.contacts?.map((item) => Number(item?.profId)),
        salutation: formdata?.lableSalutation,
        labelName: formdata?.namelable,
        fileType: Type,
        labelId: "",
        noOfLabel:
          formdata?.radio2 === 3
            ? [...checkedData?.university, ...checkedData?.institute]?.length
            : checkedData?.contacts?.length,
        entityType: formdata?.radio2 === 3 ? "institute" : "contact",
      };

      // Determine the appropriate URL path and file type
      const fileExtension = Type === "excel" ? "xlsx" : "pdf";
      const responseType =
        Type === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";
      const response = await COMMON_API_POST_FUNCTION({
        UrlPath: GET_MARKETING_GENERATED_LABELS,
        ISRETURNABLE: false,
        IsBlob: true,
        Type: "body",
        IsFullReturn: true,
        Data: _data,
      });
      let fileName = `instituteinfo.${fileExtension}`; // Default file name

      const contentDisposition = response.headers?.get("Content-Disposition");

      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
        if (fileNameMatch && fileNameMatch[1]) {
          fileName = fileNameMatch[1];
        }
      }

      const blob = new Blob([response?.data], { type: responseType });
      const urlObject = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObject;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(urlObject);
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveLabel = async () => {
    try {
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: GET_MARKETING_APPROVED_LABLES,
        Type: "body",
        Data: {
          // srNumber: "",
          // labelsId: "",
          typeOfRequest: 1,
          contIds: checkedData?.contacts
            ?.map((item) => item?.profId)
            ?.join(","),
          needPh: formdata?.checkedvalue ?? false,
          needPhone: formdata?.checkedvalue ?? false,
          needEmail: formdata?.checkedvalue2 ?? false,
          noOfLabels: checkedData?.contacts?.length,
          isGeneric: formdata?.radio2 === 3 ? true : false,
          genLabelSal: formdata?.lableSalutation,
          nameForLabels: formdata?.namelable,
          labelName: formdata?.namelable,
          fileType: "excel",
          salutation: formdata?.lableSalutation,
          entityType: formdata?.radio2 === 3 ? "institute" : "contact",
          // generatedOn: "",
          // generatedBy: "",
          // downloadFileType: "",
        },
      });
      if (result?.res) {
        toast.success(result?.res?.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const [data, setData] = useState([]);

  // Handle file input change event
  const handleFileUpload = (event) => {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      // Read the file as binary string
      reader.readAsBinaryString(file);

      // When the file is loaded
      reader.onload = () => {
        const binaryData = reader.result;
        const workbook = parseExcel(binaryData);
        const sheetData = extractSheetData(workbook);

        // Log the sheet data as a table
        console.table(sheetData); // Log the data as a table
        setData(sheetData);
      };
    }
  };

  const [isEmail, setIsEmail] = useState(true);

  const handleToggle = () => {
    setIsEmail(!isEmail);
  };

  // Parse the binary data (basic function to simulate this)

  if (TabDetails?.isMultiSelectContainer) {
    return (
      <Fragment>
        <div className="col-span-12 ">
          <div className="flex gap-2">
            {TabDetails?.tabData?.map((item, index) => (
              <button
                key={index}
                className={`py-[0.25rem] px-[0.75rem] w-fit inline-flex items-center justify-center text-sm rounded-full border border-[#A3A1A4] ${
                  item?.Value === selectedTab
                    ? "bg-gray-900 text-[#FFFFFF] "
                    : "bg-[#FFFFFF] text-[#454545] dark:[#A3A1A4]"
                } `}
                onClick={() => {
                  setSelectedInsideTabData({
                    selectedcontainer: item?.actionTabData,
                    selectedId: [],
                  });
                  setTitles([""]);
                  setExpandedRowIndex([]);
                  setSelectedChecked({});

                  navigate(
                    `/${
                      permissions?.includes("MARKETING ADDITIONAL")
                        ? "marketing-control"
                        : "dashboard"
                    }/${item?.Value}`
                  );
                }}
              >
                {item?.name}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-auto col-span-12 relative ">
          {" "}
          {tableData?.selectedTab?.isCustomContainerDesign ? (
            <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex  bg- col-span-2">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-700 font-medium">Email</span>
                  <div
                    className={`relative flex items-center w-16 h-8 p-1 bg-[#A3A1A4] rounded-full cursor-pointer transition duration-300`}
                    onClick={handleToggle}
                  >
                    {/* Slider */}
                    <div
                      className={`absolute w-8 h-8 rounded-full shadow-md transform transition duration-300 ${
                        isEmail
                          ? "bg-[#3942B0] translate-x-0"
                          : "bg-[#FEE449] translate-x-full"
                      }`}
                    ></div>
                    {/* Email Label */}
                    {isEmail && (
                      <span className="absolute left-4 text-xs text-white font-bold">
                        E
                      </span>
                    )}
                    {/* Phone Label */}
                    {!isEmail && (
                      <span className="absolute right-2 text-xs text-white font-bold">
                        P
                      </span>
                    )}
                  </div>
                  <span className="text-gray-700 font-medium">Phone</span>
                </div>
              </div>
              {!isEmail && (
                <div className=" col-span-2 flex flex-col  justify-center items-center bg-[#EAF2FF] h-auto rounded-md shadow-md p-4">
                  <h3 className="text-lg font-semibold text-center mb-4">
                    Custom Phone Numbers
                  </h3>
                  <div className="bg-white p-4 rounded-md w-full">
                    <div className="form_default" onSubmit={handleSubmit}>
                      <div className="h-[200px] w-full rounded-md overflow-y-auto border border-gray-200 p-2">
                        {titles.map((title, index) => (
                          <div key={index} className="items-center gap-2 mb-2">
                            <input
                              type="text"
                              placeholder="Enter Phone Number"
                              value={title}
                              onChange={(e) =>
                                handleInputChange(index, e.target.value)
                              }
                              className="flex-grow border border-gray-300 rounded px-2 py-1 w-full"
                            />
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="bg-[#3942B0] hover:bg-[#292F7C] text-white rounded-md mt-4 py-2 px-4 w-full"
                        onClick={addMoreFields}
                      >
                        Add More
                      </button>
                    </div>
                  </div>
                  <div className="w-full flex justify-between items-center pt-4">
                    <button
                      className="bg-[#3942B0] hover:bg-[#292F7C] text-white rounded-md py-2 px-4 flex items-center gap-2"
                      onClick={() => {
                        downloadBook("excel", DOWNLOAD_CUSTOM_SAMPLE);
                      }}
                    >
                      <DownloadIcon className="w-4 h-4" /> Download Sample
                    </button>
                    <input
                      type="file"
                      accept=".xlsx, .xls, .csv"
                      className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-gray-100 file:cursor-pointer"
                      onChange={(e) => {
                        setformdata((_pre) => ({
                          ..._pre,
                          phoneFile: e.target.files[0],
                        }));
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Custom Email IDs Section */}
              {isEmail && (
                <div className=" col-span-2 flex flex-col justify-center items-center bg-[#EAF2FF] h-auto rounded-md shadow-md p-4">
                  <h3 className="text-lg font-semibold text-center mb-4">
                    Custom Email IDs
                  </h3>
                  <div className="bg-white p-4 rounded-md w-full">
                    <div className="form_default" onSubmit={handleSubmit}>
                      <div className="h-[200px] w-full rounded-md overflow-y-auto border border-gray-200 p-2">
                        {titles.map((title, index) => (
                          <div key={index} className="items-center gap-2 mb-2">
                            <input
                              type="email"
                              placeholder="Enter Email Address"
                              value={title}
                              onChange={(e) =>
                                handleInputChange(index, e.target.value)
                              }
                              className="flex-grow border border-gray-300 rounded px-2 py-1 w-full"
                            />
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="bg-[#3942B0] hover:bg-[#292F7C] text-white rounded-md mt-4 py-2 px-4 w-full"
                        onClick={addMoreFields}
                      >
                        Add More
                      </button>
                    </div>
                  </div>
                  <div className="w-full flex justify-between items-center pt-4">
                    <button
                      className="bg-[#3942B0] hover:bg-[#292F7C] text-white rounded-md py-2 px-4 flex items-center gap-2"
                      onClick={() => {
                        downloadBook("excel", DOWNLOAD_CUSTOM_SAMPLE);
                      }}
                    >
                      <DownloadIcon className="w-4 h-4" /> Download Sample
                    </button>
                    <input
                      type="file"
                      accept=".xlsx, .xls, .csv"
                      className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-gray-100 file:cursor-pointer"
                      onChange={(e) => {
                        setformdata((_pre) => ({
                          ..._pre,
                          emailFile: e.target.files[0],
                        }));
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex w-full gap-2  py-4">
              {tableData?.selectedTab?.actionTabData?.map((item, index) => (
                <div
                  className="min-w-[80%] sm:min-w-[40%] md:min-w-[30%] 2xl:min-w-[18%] h-[50vh] bg-[#CDDEFF] p-2 rounded-[4px] shadow	"
                  key={index}
                >
                  <div className="flex justify-between">
                    <h1 className="text-sm md:text-sm text-[#000000] dark:text-slate-100 font-bold mb-[0.5rem]">
                      {item?.name}
                    </h1>
                  </div>

                  <div className="h-[78%] bg-[#F5F5F5]  rounded-[4px] ">
                    <div
                      // multiple
                      className="w-full h-full border-gray-300 rounded-md focus:border-[#292F7C] focus:ring focus:ring-[#3942B0] focus:ring-opacity-50 overflow-auto"
                      // onChange={(e) => handleSelectChange1(e, "salesRep")}
                      style={{
                        padding: "0px",
                      }}
                    >
                      {/*  &&  */}
                      {checkedloading?.[item?.visiblevalue] ? (
                        <div className="pt-[50%]">
                          <SpinnerLoader loading={true} />
                        </div>
                      ) : (
                        checkedData[item?.visiblevalue]?.map(
                          (childItem, index) => (
                            <div
                              key={index}
                              className="p-2 cursor-pointer flex items-center gap-2 hover:bg-[#3942B0] hover:text-white"
                              value={JSON.stringify(childItem)}
                              onClick={() => {
                                setSelectedChecked((prev) =>
                                  handleCheckedChange(prev, item, childItem, {
                                    target: {
                                      checked: Array.isArray(
                                        selectedChecked[item?.visiblevalue]
                                      )
                                        ? !selectedChecked[
                                            item?.visiblevalue
                                          ]?.includes(
                                            childItem[item?.checkingValue]
                                          )
                                        : true,
                                    },
                                  })
                                );
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={
                                  Array.isArray(
                                    selectedChecked[item?.visiblevalue]
                                  )
                                    ? selectedChecked[
                                        item?.visiblevalue
                                      ]?.includes(
                                        childItem[item?.checkingValue]
                                      )
                                    : false
                                }
                                onChange={(e) => {
                                  e.stopPropagation();
                                  setSelectedChecked((prev) =>
                                    handleCheckedChange(
                                      prev,
                                      item,
                                      childItem,
                                      e
                                    )
                                  );
                                }}
                              />

                              <div>
                                {item?.isDifferentiate ? (
                                  Object.entries(
                                    item?.DifferentiateBodyData || {}
                                  ).map(([key, vvalue]) => (
                                    <div key={key}>
                                      <span className="font-semibold	">
                                        {key}
                                      </span>
                                      {key && ":"}{" "}
                                      <span className="font-normal">
                                        {vvalue?.isSeparate
                                          ? `${childItem[vvalue?.first]} (${
                                              childItem[vvalue?.second]
                                            })`
                                          : childItem[vvalue]}
                                      </span>
                                    </div>
                                  ))
                                ) : (
                                  <div>{childItem[item?.optionLable]}</div>
                                )}
                              </div>
                            </div>
                          )
                        )
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between mt-2 ">
                    {/* ${
                        checkedloading[Object.keys(checkedloading)[0]] &&
                        "pointer-events-none	opacity-[0.5]"
                      } just add this code inside the parent flex to avoiding other card function to be called  */}
                    <div className={`flex gap-2 `}>
                      <span className="p-2">Select:</span>
                      <button
                        className="p-2 bg-white rounded-[4px] hover:bg-[#A3A1A4] hover:text-white"
                        onClick={() => {
                          setSelectedChecked((prev) =>
                            handleSelcteDelete(
                              prev,
                              item,
                              [],
                              true,
                              checkedData[item?.visiblevalue]?.map(
                                (_item) => _item[item?.checkingValue]
                              )
                            )
                          );
                        }}
                      >
                        All
                      </button>
                      <button
                        className="p-2 bg-white rounded-[4px] hover:bg-[#A3A1A4] hover:text-white"
                        onClick={() => {
                          setSelectedChecked((prev) =>
                            handleSelcteDelete(prev, item, [], false, [])
                          );
                        }}
                      >
                        Deselect
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-center gap-2 mt-1">
                    {" "}
                    {checkedData[item?.visiblevalue]?.length > 0 && (
                      <div className="flex gap-2">
                        Count:{" "}
                        {selectedChecked[item?.visiblevalue]?.length ?? 0}/
                        {checkedData[item?.visiblevalue]?.length}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-2 justify-end py-4 col-span-12 sticky top-0 z-10">
            {tableData?.selectedTab?.additionalTabData?.map((item, index) => {
              return (
                <div
                  className="flex items-center gap-2 bg-[#A3A1A4] p-1 rounded-[4px] hover:text-white cursor-pointer"
                  key={index}
                >
                  <input
                    type="radio"
                    name={item?.actionValue}
                    value={item?.actionValue}
                    checked={formdata?.radio === item?.actionValue}
                    id={item?.actionValue}
                    onChange={(e) => {
                      setformdata((prev) => ({
                        ...prev,
                        radio: Number(e.target.value),
                      }));
                    }}
                  />{" "}
                  {/* Same name for all radio buttons */}
                  <div>{item?.name}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div
          className={`col-span-12 grid grid-cols-1 md:grid-cols-${
            tableData?.selectedTab?.ishideThird ? "2" : "3"
          } gap-2 border-b-2 border-[#A3A1A4] mb-[5%] pb-[0.5rem]`}
        >
          <div className="border-t-2 md:border-t-0 md:border-r-2 border-[#A3A1A4] p-2 min-h-[400px]">
            {" "}
            <div className="cxebx">
              <div>
                <label
                  className="block text-[#3942B0]  text-[1.5rem] cw92y ci4cg uppercase"
                  htmlFor="email"
                >
                  Compose Sms
                </label>

                <textarea
                  className="c03gb c3ff8 w-100imp "
                  rows="5"
                  cols="40"
                  value={formdata?.smstext}
                  placeholder="Write your Message here... "
                  onChange={(e) => {
                    setformdata((_pre) => ({
                      ..._pre,
                      smstext: e.target.value,
                    }));
                  }}
                />
                <div className="flex justify-end">
                  <Button
                    type="submit"
                    text="Send Sms"
                    // click={handleComposeSms}
                    click={handleEditSms}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="border-t-2 md:border-t-0  md:border-r-2 border-[#A3A1A4] p-2 min-h-[400px]">
            <div className="cxebx">
              <div>
                <div className="block text-[#3942B0] cw92y ci4cg text-[1.5rem] uppercase">
                  Compose Email
                </div>
                <label className="block  text-sm cw92y ci4cg" htmlFor="email">
                  Subject of the Email:
                </label>
                <input
                  className="border-none w-full "
                  type="text"
                  placeholder="Greeting From Cengage India. "
                  value={formdata?.subject}
                  onChange={(e) => {
                    setformdata((prev) => ({
                      ...prev,
                      subject: e.target.value,
                    }));
                  }}
                />
                <div className="flex justify-end mt-2">
                  <Button
                    type="submit"
                    text="Edit Email"
                    click={() => {
                      handleEditEmail();
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
          {!tableData?.selectedTab?.ishideThird && (
            <div className="min-h-[400px]">
              <div className="block text-[#3942B0] text-[1.5rem] cw92y ci4cg">
                Label Printing
              </div>
              <div
                className="flex items-center gap-2  p-1 rounded-[4px] cursor-pointer"
                // key={item?.id}
              >
                <input
                  type="radio"
                  id={3}
                  name="3"
                  value={3}
                  checked={formdata?.radio2 === 3}
                  onChange={(e) => {
                    setformdata((prev) => ({
                      ...prev,
                      radio2: Number(e.target.value),
                    }));
                  }}
                />{" "}
                {/* Same name for all radio buttons */}
                <div>Generic Lable</div>
              </div>
              <div
                className="flex items-center gap-2 justify-center p-1 rounded-[4px] cursor-pointer"
                // key={item?.id}
              >
                <div className="block  text-sm cw92y ci4cg min-w-[100px]">
                  For: <span className="red_icon">*</span>
                </div>
                <div className="w-full">
                  <select
                    onChange={(e) => {
                      setformdata((prev) => ({
                        ...prev,
                        labelfor: e.target.value,
                      }));
                    }}
                    className={`block py-2.5 px-4 w-full text-sm text-gray-500 bg-[white]  selectdesingcomponent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer w-[60%] `}
                  >
                    <option id="Pr" name="Pr">
                      Professor
                    </option>
                    <option id="P" name="P">
                      Principal
                    </option>
                    <option id="L" name="P">
                      Librarian
                    </option>
                    <option id="D" name="P">
                      Director
                    </option>
                  </select>{" "}
                  {error?.labelfor && <TextError>{error?.labelfor}</TextError>}
                </div>
                {/* Same name for all radio buttons */}
              </div>

              <div
                className="flex items-center gap-2 justify-center p-1 rounded-[4px] cursor-pointer"
                // key={item?.id}
              >
                <label
                  className="block  text-sm cw92y ci4cg min-w-[100px]"
                  htmlFor="email"
                >
                  Salutation: <span className="red_icon">*</span>
                </label>
                <div className="w-full">
                  <input
                    className="border-none w-full "
                    type="text"
                    placeholder="To Professor. "
                    value={formdata?.lableSalutation}
                    onChange={(e) => {
                      setformdata((prev) => ({
                        ...prev,
                        lableSalutation: e.target.value,
                      }));
                    }}
                  />
                  {error?.lableSalutation && (
                    <TextError>{error?.lableSalutation}</TextError>
                  )}
                </div>
              </div>
              <div
                className="flex items-center gap-2  p-1 rounded-[4px] cursor-pointer border-b-2 border-dotted border-[#A3A1A4] pb-4"
                // key={item?.id}
              >
                <input
                  type="radio"
                  id={4}
                  name="4"
                  value={4}
                  checked={formdata?.radio2 === 4}
                  onChange={(e) => {
                    setformdata((prev) => ({
                      ...prev,
                      radio2: Number(e.target.value),
                    }));
                  }}
                />{" "}
                <div>Individual Lable</div>
              </div>
              <div className="mt-2">
                <label className="block  text-sm cw92y ci4cg" htmlFor="email">
                  Name the labels: <span className="red_icon">*</span>
                </label>
                <div className="w-full">
                  <input
                    className="border-none w-full "
                    type="text"
                    placeholder="Greeting From Cengage India. "
                    value={formdata?.namelable}
                    onChange={(e) => {
                      setformdata((prev) => ({
                        ...prev,
                        namelable: e.target.value,
                      }));
                    }}
                  />
                  {error?.namelable && (
                    <TextError>{error?.namelable}</TextError>
                  )}
                </div>
              </div>

              <div
                className="flex items-center gap-2  p-1 rounded-[4px] cursor-pointer"
                // key={item?.id}
              >
                <input
                  className="border-none w-full "
                  type="checkbox"
                  placeholder="To Professor. "
                  checked={formdata.checkedvalue}
                  onChange={(e) => {
                    setformdata((prev) => ({
                      ...prev,
                      checkedvalue: e.target.checked,
                    }));
                  }}
                />
                <label
                  className="block  text-sm cw92y ci4cg min-w-[100px]"
                  htmlFor="email"
                >
                  Include Phone Numbers
                </label>
              </div>
              <div
                className="flex items-center gap-2 j p-1 rounded-[4px] cursor-pointer"
                // key={item?.id}
              >
                <input
                  className="border-none w-full "
                  type="checkbox"
                  placeholder="To Professor. "
                  checked={formdata.checkedvalue2}
                  onChange={(e) => {
                    setformdata((prev) => ({
                      ...prev,
                      checkedvalue2: e.target.checked,
                    }));
                  }}
                />
                <label
                  className="block  text-sm cw92y ci4cg min-w-[100px]"
                  htmlFor="email"
                >
                  Include Email IDs
                </label>
              </div>
              <div className="flex justify-between mt-2">
                <div>Generate Labels</div>
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    text="PDF"
                    click={() => {
                      handleGenerateLabel({ Type: "pdf" });
                    }}
                  />
                  <Button
                    type="submit"
                    text="RTF"
                    click={() => {
                      handleGenerateLabel({ Type: "rtf" });
                    }}
                  />

                  <Button
                    type="submit"
                    text="Excel"
                    click={() => {
                      handleGenerateLabel({ Type: "excel" });
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-between mt-2">
                <div>For Fulfillment Admin</div>
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    text="Approve Labels"
                    click={handleApproveLabel}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </Fragment>
    );
  }

  const ExportExcelFile = async (rangeValue) => {
    try {
      const fileType = "excel";

      // Determine the appropriate URL path and file type
      const fileExtension = fileType === "excel" ? "xlsx" : "pdf";
      const responseType =
        fileType === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";

      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: `${
          tableData?.selectedTab?.downloadData?.downloadUrl
        }?sDate=${moment(new Date(tableData?.startDate)).format(
          "YYYY-MM-DD"
        )}&eDate=${moment(new Date(tableData?.endDate)).format("YYYY-MM-DD")}`,
        ISRETURNABLE: false,
        IsBlob: true,
        Type: "param",
        IsFullReturn: true,
        // Data: {
        //   sDate: moment(new Date(rangeValue?.selection?.startDate)).format(
        //     "YYYY-MM-DD"
        //   ),
        //   eDate: moment(new Date(rangeValue?.selection?.endDate)).format(
        //     "YYYY-MM-DD"
        //   ),
        // },
      });

      let fileName = `instituteinfo.${fileExtension}`; // Default file name

      const contentDisposition = response.headers?.get("Content-Disposition");

      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
        if (fileNameMatch && fileNameMatch[1]) {
          fileName = fileNameMatch[1];
        }
      }
      const blob = new Blob([response?.data], { type: responseType });
      const urlObject = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObject;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(urlObject);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="col-span-12">
      <div className="flex justify-between">
        {" "}
        <div className="flex gap-2">
          {TabDetails?.tabData?.map((item, index) => (
            <button
              key={index}
              className={`py-[0.25rem] px-[0.75rem] inline-flex items-center justify-center text-sm rounded-full border border-[#A3A1A4] ${
                item?.Value === selectedTab
                  ? "bg-gray-900 text-[#FFFFFF] "
                  : "bg-[#FFFFFF] text-[#454545] dark:[#A3A1A4]"
              } `}
              onClick={() => {
                setSelectedInsideTabData({
                  selectedrow: [],
                  selectedId: [],
                });
                setExpandedRowIndex([]);
                navigate(`/dashboard/${item?.Value}`);
              }}
            >
              {item?.name}
            </button>
          ))}
        </div>
        {tableData?.selectedTab?.downloadData?.isDownload && (
          <div className="relative ">
            <div
              className="cursor-pointer addition_button w-[30px] h-[30px] rounded-[4px] flex items-center justify-center svgParent "
              // onClick={() => setopenExportTab(!openExportTab)}
              onClick={() => {
                ExportExcelFile();
              }}
            >
              <Tooltip title="Download Details" placement="right">
                <DownloadIcon className="svgchild" />
              </Tooltip>
            </div>
            {openExportTab && (
              <div
                className="z-[1000] crm_threedotsiconclickfunction bg-[#ffffff] absolute shadow-2xl roundex-[12px]"
                style={{
                  top: "2.5rem",
                  right: "1rem",
                  width: "fit-content",
                  left: "initial",
                  padding: "1rem",
                }}
              >
                {" "}
                <div className=" mt-2  ">
                  <h2 className="crm_sub_head_design crm_font_w_600 crm_border_botton_desgin_hr p-2">
                    Select Date-Range
                  </h2>{" "}
                </div>
                <DateRangePickerComponent
                  DownloadApi={
                    tableData?.selectedTab?.downloadData?.downloadUrl
                  }
                />
              </div>
            )}
          </div>
        )}
        {tableData?.selectedTab?.actionTabData?.length > 0 &&
          selectedInsideTabData?.selectedrow?.length > 0 && (
            <div className="block">
              <div className="relative inline-block menu_bar_uppper_div_desing">
                <div className="cursor-pointer" onClick={toggleMenu}>
                  <MenuOpenIcon />{" "}
                  {selectedInsideTabData?.selectedrow?.length > 0 && (
                    <span className="text-white bg-[#3942B0] p-2 rounded-[25%] text-[12px]">
                      {selectedInsideTabData?.selectedrow?.length}
                    </span>
                  )}
                </div>

                <div
                  className={`origin-top-right w-max	 absolute menu_bar_drop_down_desing mt-2 flex gap-2 p-2 rounded-lg shadow-xl bg-[#F5F5F5] ring-1 ring-black ring-opacity-5 right-[55px] top-[-5px]
      transform transition-all duration-[700ms] ease-[cubic-bezier(0.4, 0, 0.2, 1)] 
      ${
        menuOpen
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-[-20px] scale-95 pointer-events-none"
      } top-[-20px]  right-[60px]`}
                >
                  {tableData?.selectedTab?.actionTabData?.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => handleTabAction(item)}
                      className="bg-[#3942B0] cursor-pointer p-1 text-white rounded-md hover:bg-[#3942B0] transition-all duration-300 ease-in-out transform hover:scale-105"
                    >
                      {item?.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
      </div>

      <div className="mt-[1%] overflow-auto col-span-12">
        <div className="py-[0.5rem] flex justify-between">
          <SearchBar
            placeholder="Search database..."
            searchValue={tableData?.searchText}
            setSearchValue={(value) => {
              setTableData((prev) => ({
                ...prev,
                searchText: value?.trim(),
              }));
            }}
          />

          {tableData?.selectedTab?.downloadData?.isDownload && (
            <div className="flex gap-2">
              <div>
                {" "}
                <SearchBar
                  placeholder="Search database..."
                  searchValue={tableData?.startDate}
                  setSearchValue={(value) => {
                    setTableData((prev) => ({
                      ...prev,
                      startDate: value?.trim(),
                    }));
                  }}
                  type="date"
                />
              </div>
              _
              <div>
                {" "}
                <SearchBar
                  placeholder="Search database..."
                  type="date"
                  searchValue={tableData?.endDate}
                  setSearchValue={(value) => {
                    setTableData((prev) => ({
                      ...prev,
                      endDate: value?.trim(),
                    }));
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <DashboardCard07
          key={1}
          title={""}
          tableHeaders={
            tableData?.selectedTab?.isEditable
              ? DynamicParentHeader?.[tableData?.selectedTab?.isEditableIndex]
              : tableData?.selectedTab?.tableHeader
          }
          Isloading={loading}
          tableData={tableData?.data?.object}
          isAdditional={true}
          inSideHeader={DashboardFullFillmentInsideTabRequested}
          MinHeight={520}
          InsideTabUrl={tableData?.selectedTab?.insideTabUrl}
          Action={tableData?.selectedTab?.tabValue}
          expandedRowIndexData={expanedRowIndex}
          isPrintDetails={tableData?.selectedTab?.isPrintDetails}
          isPrintCoverLetter={tableData?.selectedTab?.isPrintCoverLetter}
        />
        {tableData?.data?.metadata?.totalAmountOfPages > 1 && (
          <CustomPagination
            count={tableData?.data?.metadata?.totalAmountOfPages}
            setCurrentPage={(page) => {
              getTableData({
                data: tableData?.selectedTab,
                startIndex: page,
                notSelected: true,
              });
            }}
          />
        )}
      </div>
    </div>
  );
};

export default DashboardTabBased;
