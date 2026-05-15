import React, { useMemo, useState } from "react";
import TableLayout from "../Common/TableLayout";
import {
  CALL_MADE_TO_INSTITUTE,
  DOWNLOAD_INSTITUTE_DATA,
  GET_BROWSE_INSTITUTE,
} from "../../utils/Services/apiroutes";
import useSearch from "../../utils/CustomHooks/useSearch";
import SearchBar from "../Common/SearchBar";
import CustomPagination from "../Common/CustomPagination";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import { useDispatch, useSelector } from "react-redux";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import ActionUniversity from "../Action/ActionUniversity";
import { Tooltip } from "@material-ui/core";
import { COMMON_API_GET_FUNCTION } from "../../utils/Services/apifunction";
const BrowseUniversity = () => {
  const [searchValue, setSearchValue] = useState();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      GET_BROWSE_INSTITUTE,
      {
        type: 1,
        rowSize: 12,
        pageNo: 0,
        searchText: "",
      },
      "post"
    );
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state?.auth);

  const BrowseUniversityColumn = useMemo(() => {
    const columns = [
      {
        Header: "University Name",
        MaxWidth: "200px",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  {/* <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.instName}`}</span> */}
                  <WordWrapEllipse MaxWidth={"200px"} Text={value?.instName} />
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Address",
        accessor: (Value) => {
          return (
            <span className="emailLowerCase">
              <WordWrapEllipse MaxWidth={"200px"} Text={Value?.addressLine1} />
            </span>
          );
        },
      },
      {
        Header: "City",
        accessor: (value) => {
          return <>{<span>{value?.city}</span>}</>;
        },
      },
      {
        Header: "State",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.state}`}</p>
            </div>
          );
        },
      },
      {
        Header: "Revenue",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value?.totalRevenue}`}</p>
            </div>
          );
        },
      },
      {
        Header: "Enrollment",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.enrollment}`}</p>
            </div>
          );
        },
      },
      {
        Header: "Potential",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.potential}`}</p>
            </div>
          );
        },
      },
    ];
    if (permissions?.includes("EDIT UNIVERISTY")) {
      columns.push({
        Header: "Edit",
        accessor: (value) => {
          return (
            <div
              style={{ width: "3rem" }}
              onClick={() => editHandler(value)}
              className="cursor-pointer"
            >
              {CENGAGE_SAMS_SVGS.editIconSvg}
            </div>
          );
        },
      });
    }
    return columns;
  });
  const BrowseNewFollowUPColumn = useMemo(
    () => [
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
                      Text={value?.salesRep}
                    />
                  </span>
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
        Header: "Professor Name",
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
        Header: "Sampled Books",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer min-w-[200px] flex gap-2">
                    <WordWrapEllipse
                      MaxWidth={"200px"}
                      Text={value?.sampledBooks ?? ""}
                    />

                    {value?.sampledBooks?.length > 1 && (
                      <Tooltip
                        title={
                          <React.Fragment>
                            {value?.sampledBooks
                              ?.slice(1)
                              ?.map((item, index) => (
                                <div
                                  className="text-[#FFFFFF] p-2"
                                  // onClick={() => contactNavigater(item)}
                                  key={index}
                                >
                                  {item}
                                </div>
                              ))}
                          </React.Fragment>
                        }
                        placement="right"
                      >
                        <span className="text-[#3942B0] cursor-pointer">
                          {value.sampledBooks?.length > 1
                            ? `+${value.sampledBooks?.length - 1}`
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
        Header: "Meeting Date",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${
                    value?.meetingDate && value?.meetingDate
                  } `}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Call Type",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {value?.callType ?? ""}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Meeting Type",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {value?.meetingType ?? ""}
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
        UrlPath: DOWNLOAD_INSTITUTE_DATA,
        ISRETURNABLE: false,
        IsBlob: true,
        IsFullReturn: true,
      });

      let fileName = "univeristy.xlsx"; // Default file name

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

  const editHandler = (value) => {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        <ActionUniversity
          showHeader={false}
          FromBrowse={true}
          HandleSave={() => {
            setParams((pre) => {
              return { ...pre, searchText: "" };
            });
          }}
        />
      )
    );
    dispatch(
      setModalData({
        size: 1000,
        data: value,
        header: "Edit University",
      })
    );
  };

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse University
        </h1>
      </div>
      <div className="flex justify-between">
        <SearchBar
          placeholder="Search University..."
          searchValue={searchValue}
          setSearchValue={(value) => {
            setParams((pre) => {
              return { ...pre, searchText: value?.trim() };
            });
            setSearchValue(value);
          }}
        />
        {/* <div className=" hidden lg:block">
          <div className=" flex justify-end gap-2 ">
            <button
              className="normalbuttondesing h-[38px]"
              onClick={downloadBook}
            >
              Download
            </button>
          </div>
        </div> */}
      </div>
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowseUniversityColumn}
          data={data ?? []}
          loading={loading}
          isExpandable={true}
          InsideTabUrl={CALL_MADE_TO_INSTITUTE}
          insideTableColumns={BrowseNewFollowUPColumn}
          isDownloadPdf={true}
          DownloadPdfApi={DOWNLOAD_INSTITUTE_DATA}
          Params={"instId"}
          ParentParams={"instID"}
          DownloadParentParams={"instId"}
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
    </div>
  );
};

export default BrowseUniversity;
