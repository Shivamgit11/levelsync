import React, { useEffect, useMemo, useState } from "react";
import TableLayout from "../Common/TableLayout";
import useSearch from "../../utils/CustomHooks/useSearch";
import { Tooltip } from "@mui/material";
import {
  BROWSE_BOOKS,
  DOWNLAOD_PDF_CALL_RELATED_TO_USER_PRODUCTIVITY,
  DOWNLOAD_BOOKS,
  DOWNLOAD_USER_PRODUCTIVITY,
  GET_ALL_USER_PRODUCTIVITY,
  GET_CALL_RELATED_TO_USER_PRODUCTIVITY,
} from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import {
  CircularProgress,
  FormControlLabel,
  IconButton,
  Switch,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
  COMMON_API_GET_FUNCTION,
  TOOGLEBOOKPRINTSTATUSAPI,
} from "../../utils/Services/apifunction";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setIsOpen, setModalBody } from "../../utils/Store/Modal/ModalSlice";
import DeleteModal from "../Common/Modals/DeleteModal/DeleteModal";
import { DELETENTRYOFTYPE } from "../../utils/Services/apiroutes";
import SearchBar from "../Common/SearchBar";
import moment from "moment";
import SearchableDropdown from "../Common/FilterSelect";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
const printStatus = {
  Y: true,
  N: false,
};

const BrowseUserProductivity = () => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      GET_ALL_USER_PRODUCTIVITY,
      {
        // criteria: "isbn",
        rowSize: 12,
        pageNo: 0,
        searchText: "",
      },
      "get"
    );
  const [bookId, setBookId] = useState(null);
  const navTo = useNavigate();
  const dispatch = useDispatch();
  const [searchValue, setSearchValue] = useState();
  const [criteria, searchCriteria] = useState("isbn");
  const { permissions } = useSelector((state) => state?.auth);

  async function outOfPrintHandler(val, id) {
    setLoading(true);
    setBookId(id);
    try {
      const res = await TOOGLEBOOKPRINTSTATUSAPI({ bookId: id });
      if (res.status === true) {
        toast.success(res.message);
        setParams({ ...params });
      }
    } catch (error) {
      toast.error(error);
    }
  }

  function editBookHandler(bookId) {
    navTo("/browse/editbook", {
      state: {
        id: bookId,
      },
    });
  }

  function deleteClickHandler(id) {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(() => (
        <DeleteModal
          setReload={() => setParams({ ...params })}
          url={DELETENTRYOFTYPE}
          params={{ id: id, type: "book" }}
        />
      ))
    );
  }

  const BrowseUserProductivityColumn = useMemo(() => {
    const columns = [
      {
        Header: "Rep Name",
        accessor: (value) => {
          return (
            <div className="cursor-pointer">
              <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.repFullName}`}</span>
            </div>
          );
        },
      },
      {
        Header: "Designation",
        accessor: (value) => {
          return (
            <span className="emailLowerCase">
              <WordWrapEllipse MaxWidth={"300px"} Text={value?.designation} />
            </span>
          );
        },
      },
      {
        Header: "Category",
        accessor: (value) => {
          return (
            <span>
              <WordWrapEllipse MaxWidth={"300px"} Text={value?.category} />
            </span>
          );
        },
      },
      {
        Header: "No of Call",
        MinWidth: "100px",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.noOfCall}`}</p>
            </div>
          );
        },
      },
      {
        Header: "Book Category",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.category}`}</p>
            </div>
          );
        },
      },
      {
        Header: "Region",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.regionName}`}</p>
            </div>
          );
        },
      },
    ];

    return columns;
  }, [
    permissions,
    loading,
    bookId,
    printStatus,
    outOfPrintHandler,
    deleteClickHandler,
    editBookHandler,
  ]);

  const BrowseNewFollowUPColumn = useMemo(
    () => [
      {
        Header: "Professor Name",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${
                    value?.professorName && value?.professorName
                  } (${value?.departmentName})`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Institute Name",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.instituteName}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Meeting Date",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${
                    value?.planDate &&
                    moment(value?.planDate).format("DD-MM-YYYY")
                  } `}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Potential",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${
                    value?.addPotential && value?.addPotential
                  } `}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Enrollment",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${
                    value?.enrollment && value?.enrollment
                  } `}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Title Promoted",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer min-w-[200px] flex gap-2">
                    <WordWrapEllipse
                      MaxWidth={"200px"}
                      Text={value?.titlePromated?.[0]?.title ?? ""}
                    />

                    {value?.titlePromated?.length > 1 && (
                      <Tooltip
                        title={
                          <React.Fragment>
                            {value?.titlePromated
                              ?.slice(1)
                              ?.map((item, index) => (
                                <div
                                  className="text-[#FFFFFF] p-2"
                                  // onClick={() => contactNavigater(item)}
                                  key={index}
                                >
                                  {item?.title}
                                </div>
                              ))}
                          </React.Fragment>
                        }
                        placement="right"
                      >
                        <span className="text-[#3942B0] cursor-pointer">
                          {value.titlePromated?.length > 1
                            ? `+${value.titlePromated?.length - 1}`
                            : ""}
                        </span>
                      </Tooltip>
                    )}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Sales Rep",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {/* {`${value?.instituteName}`}{" "} */}
                    <WordWrapEllipse
                      MaxWidth={"200px"}
                      Text={value?.userFullName}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
    ],
    []
  );

  const downloadBook = async () => {
    try {
      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: DOWNLOAD_USER_PRODUCTIVITY,
        ISRETURNABLE: false,
        IsBlob: true,
        IsFullReturn: true,
      });

      let fileName = "browseuserproductivity.xlsx"; // Default file name

      const contentDisposition = response.headers?.get("Content-Disposition");

      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
        if (fileNameMatch && fileNameMatch[1]) {
          fileName = fileNameMatch[1];
        }
      }

      const blob = new Blob([response?.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      // Create a download link
      const urlObject = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObject;
      link.download = fileName;

      // Append the link to the document and trigger the download
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(urlObject);

      return { res: "File downloaded successfully" };
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!loading) {
      setBookId(null);
    }
  }, [loading]);

  return (
    <>
      <div className="">
        <div>
          <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
            Browse User Productivity
          </h1>
        </div>

        <div className="block md:flex justify-between">
          <div className="flex gap-0">
            {" "}
            <SearchBar
              placeholder="Search User Productivity..."
              searchValue={searchValue}
              setSearchValue={(value) => {
                setParams((pre) => {
                  return {
                    ...pre,
                    searchText: value?.trim(),
                    // criteria: criteria,
                  };
                });
                setSearchValue(value);
              }}
            />
          </div>
          <div className=" hidden lg:block">
            <div className=" flex justify-end gap-2 ">
              {/* <button className="normalbuttondesing h-[38px]">Search</button> */}
              <button
                className="normalbuttondesing h-[38px]"
                onClick={downloadBook}
              >
                Download
              </button>
            </div>
          </div>
        </div>

        <div
          className="mt-[1%] overflow-auto"
          style={{ height: "calc(100vh - 290px)" }}
        >
          <TableLayout
            columns={BrowseUserProductivityColumn}
            data={data ?? []}
            loading={loading}
            isExpandable={true}
            InsideTabUrl={GET_CALL_RELATED_TO_USER_PRODUCTIVITY}
            insideTableColumns={BrowseNewFollowUPColumn}
            Params={"userId"}
            ParentParams={"userId"}
            isDownloadPdf={true}
            DownloadPdfApi={DOWNLAOD_PDF_CALL_RELATED_TO_USER_PRODUCTIVITY}
          />
        </div>
      </div>
      {metaData?.totalAmountOfPages > 1 && (
        <CustomPagination
          count={metaData?.totalAmountOfPages}
          setCurrentPage={(page) => {
            setParams((pre) => {
              return { ...pre, pageNo: page };
            });
          }}
        />
      )}
    </>
  );
};

export default BrowseUserProductivity;
