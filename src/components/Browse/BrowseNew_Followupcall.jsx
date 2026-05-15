import React, { useEffect, useMemo, useState } from "react";
import TableLayout from "../Common/TableLayout";
import { useDispatch, useSelector } from "react-redux";
import { getBrowseNewFollowUPCallData } from "../../utils/Store/Browse/BrowseSlice";
import { BROWSE_NEW_FOLLOW_UP_CALL } from "../../utils/Services/apiroutes";
import useSearch from "../../utils/CustomHooks/useSearch";
import CustomPagination from "../Common/CustomPagination";
import moment from "moment";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import { Tooltip } from "@mui/material";
import FormControl from "../Common/Controls/FormControl";
import SearchBar from "../Common/SearchBar";
import { useNavigate } from "react-router-dom";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import PredefinedModal from "../Common/Modals/CommonModal/CommonModal2";
import SimpleHeading from "../Common/Controls/Headings/SimpleHeading";
import BrowseActionSample from "./BrowActionSample";

const BrowseNew_Follow_Up_Call = () => {
  const [searchValue, setSearchValue] = useState();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_NEW_FOLLOW_UP_CALL,
      {
        rowSize: 10,
        pageNo: 0,
        startDate: moment().startOf("year").format("YYYY-MM-DD"),
        endDate: moment().endOf("year").format("YYYY-MM-DD"),
      },
      "get"
    );
  const [openModal, setOpenModal] = useState({
    open: false,
  });
  const BrowseNewFollowUPColumn = useMemo(
    () => [
      {
        Header: "Contact Name",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${
                    value?.professorName && value?.professorName
                  } `}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Institute Name",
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
                      Text={value?.instituteName}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Department",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {/* {`${value?.departmentName}`}{" "} */}
                    <WordWrapEllipse
                      MaxWidth={"200px"}
                      Text={value?.departmentName}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Contact Email",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${
                    value?.professorEmail && value?.professorEmail
                  } `}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Professor Contact",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.professorContactNumber}`}</span>
                </div>
              }
            </>
          );
        },
      },

      {
        Header: "Title Promoted",
        MinWidth: "150px",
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
        Header: "Course",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer t">
                    {value?.course}
                  </span>
                </div>
              }
            </>
          );
        },
      },

      {
        Header: "Enrollment",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer ">
                    {value?.enrollment}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Add Potential",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer ">
                    {value?.addPotential}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Author",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer ">
                    {value?.bookAuthor}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Call Date",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer t">
                    {moment(new Date(value?.planDate)).format("DD-MM-YYYY")}
                  </span>
                </div>
              }
            </>
          );
        },
      },

      {
        Header: "Meeting type",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer ">
                    {value?.meetingTypeName}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Call type",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer ">
                    {value?.callTypeName}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Status",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer ">
                    {value?.cspStatus}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Lead Date",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer t">
                    {value?.leadDate &&
                      moment(new Date(value?.leadDate)).format("DD-MM-YYYY")}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "prospect Date",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer t">
                    {value?.prospectDate &&
                      moment(new Date(value?.prospectDate)).format(
                        "DD-MM-YYYY"
                      )}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Sample/Demo DATE",
        MinWidth: "220px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer t">
                    {value?.sampledOrDemoDate &&
                      moment(new Date(value?.sampledOrDemoDate)).format(
                        "DD-MM-YYYY"
                      )}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Negotation Date",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer t">
                    {value?.negotationDate &&
                      moment(new Date(value?.negotationDate)).format(
                        "DD-MM-YYYY"
                      )}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Follow Up Date",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer t">
                    {value?.followUpDate &&
                      moment(new Date(value?.followUpDate)).format(
                        "DD-MM-YYYY"
                      )}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "ORDERED / ADOPTED DATE",
        MinWidth: "220px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer t">
                    {value?.orderedOrAdoptedDate &&
                      moment(new Date(value?.orderedOrAdoptedDate)).format(
                        "DD-MM-YYYY"
                      )}
                  </span>
                </div>
              }
            </>
          );
        },
      },

      {
        Header: "CLOSED / LOST DATE",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer t">
                    {value?.closeOrLostDate &&
                      moment(new Date(value?.closeOrLostDate)).format(
                        "DD-MM-YYYY"
                      )}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Meeting Notes",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer ">
                    {value?.note}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Update Call",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div
                  className="cursor-pointer h-[32px] w-[32px]"
                  onClick={() => {
                    navigate("/call/execute", {
                      state: {
                        data: value,
                      },
                    });
                  }}
                >
                  <Tooltip title="Update Call" placement="top">
                    {" "}
                    {CENGAGE_SAMS_SVGS?.redirectArrowIcons}
                  </Tooltip>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Sample",
        accessor: (value) => {
          return (
            <>
              {
                <div
                  className="cursor-pointer h-[32px] w-[32px]"
                  onClick={() => {
                    setOpenModal({
                      open: true,
                      data: value,
                    });
                    // navigate("/call/execute", {
                    //   state: {
                    //     data: value,
                    //   },
                    // });
                  }}
                >
                  <Tooltip title="Sample Book Request" placement="top">
                    {" "}
                    {CENGAGE_SAMS_SVGS?.redirectArrowIcons}
                  </Tooltip>
                </div>
              }
            </>
          );
        },
      },
    ],
    []
  );

  useEffect(() => {
    // dispatch(
    //   getBrowseNewFollowUPCallData({
    //     size: 15,
    //     PageNumber: 0,
    //   })
    // );
  }, []);

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Call
        </h1>
      </div>
      <div className="flex justify-between">
        <SearchBar
          placeholder="Search..."
          searchValue={searchValue}
          setSearchValue={(value) => {
            setParams((pre) => {
              return { ...pre, searchText: value?.trim() };
            });
            setSearchValue(value);
          }}
        />
        <div className="flex gap-2">
          <div>
            {" "}
            <SearchBar
              placeholder="Search database..."
              searchValue={params?.startDate}
              setSearchValue={(value) => {
                setParams((pre) => {
                  return { ...pre, startDate: value?.trim() };
                });
              }}
              type="date"
            />
          </div>{" "}
          _
          <div>
            {" "}
            <SearchBar
              placeholder="Search database..."
              type="date"
              searchValue={params?.endDate}
              setSearchValue={(value) => {
                setParams((pre) => {
                  return { ...pre, endDate: value?.trim() };
                });
              }}
            />
          </div>
        </div>
      </div>
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowseNewFollowUPColumn}
          data={data ?? []}
          loading={loading}
        />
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

      {openModal?.open && (
        <PredefinedModal
          OPENPOPUP={openModal?.open}
          CONTENT={
            <BrowseActionSample
              Data={openModal?.data}
              handleClose={() => {
                setOpenModal(false);
              }}
            />
          }
          Header={"Title Promoted"}
          MAXWIDTH={1000}
          HANDLECLSOEPOPUP={() => {
            setOpenModal(false);
          }}
          HandleClosePopup={() => {
            setOpenModal(false);
          }}
        />
      )}
    </div>
  );
};

export default BrowseNew_Follow_Up_Call;
