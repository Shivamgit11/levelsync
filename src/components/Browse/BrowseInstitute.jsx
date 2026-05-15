import React, { useMemo, useState } from "react";
import { BrowseUnivetsityOptionSearchSelect } from "./HelpersBrowse";
import FormElement from "../Common/Formelement";
import TableLayout from "../Common/TableLayout";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  CALL_MADE_TO_INSTITUTE,
  GET_BROWSE_INSTITUTE,
} from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import SearchBar from "../Common/SearchBar";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import { useDispatch, useSelector } from "react-redux";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import AddInstitute from "../Action/AddInstitute";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";

const BrowseInstitute = () => {
  const [formdetails, setformdetails] = useState();
  const [searchValue, setSearchValue] = useState();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      GET_BROWSE_INSTITUTE,
      {
        type: 2,
        rowSize: 12,
        pageNo: 0,
      },
      "post"
    );
  const { permissions } = useSelector((state) => state?.auth);
  const dispatch = useDispatch();

  const BrowseInstituteColumn = useMemo(() => {
    const columns = [
      {
        Header: "Institute Name",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"200px"}
                      Text={value?.instName}
                    />
                  </span>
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

    if (permissions?.includes("EDIT INSTITUTE")) {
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

  const editHandler = (value) => {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(<AddInstitute showHeader={false} FromBrowse={true} />)
    );
    dispatch(
      setModalData({
        size: 1000,
        data: value,
        header: "Edit Institute",
      })
    );
  };
  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Institute
        </h1>
      </div>

      <div className="flex justify-between">
        <SearchBar
          placeholder="Search Institute..."
          searchValue={searchValue}
          setSearchValue={(value) => {
            setParams((pre) => {
              return { ...pre, searchText: value?.trim() };
            });
            setSearchValue(value);
          }}
        />
      </div>
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowseInstituteColumn}
          data={data ?? []}
          loading={loading}
          isExpandable={true}
          InsideTabUrl={CALL_MADE_TO_INSTITUTE}
          insideTableColumns={BrowseNewFollowUPColumn}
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

export default BrowseInstitute;
