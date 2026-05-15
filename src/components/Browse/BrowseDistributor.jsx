import React, { useEffect, useMemo, useState } from "react";
import TableLayout from "../Common/TableLayout";
import { useDispatch, useSelector } from "react-redux";
import {
  BROWSE_DISTRIBUTOR,
  BROWSE_NEW_FOLLOW_UP_CALL,
} from "../../utils/Services/apiroutes";
import useSearch from "../../utils/CustomHooks/useSearch";
import CustomPagination from "../Common/CustomPagination";
import moment from "moment";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import { Tooltip } from "@mui/material";
import SearchBar from "../Common/SearchBar";
import { useNavigate } from "react-router-dom";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import ChannelPartner from "../Action/ChannelPartner";

const BrowseDistributor = () => {
  const [searchValue, setSearchValue] = useState();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_DISTRIBUTOR,
      {
        rowSize: 12,
        pageNo: 0,
      },
      "get"
    );
  const { permissions } = useSelector((state) => state?.auth);

  const BrowseDistributorColumn = useMemo(() => {
    const columns = [
      {
        Header: "Organisation",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    <WordWrapEllipse MaxWidth={"200px"} Text={value?.orgName} />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Cont. Person",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    <WordWrapEllipse
                      MaxWidth={"200px"}
                      Text={value?.contPerson}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Level 1",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.distLevel1Text}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Level 2",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${
                    value?.distLevel2Text && value?.distLevel2Text
                  } `}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "PHONE NUMBER",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.phoneNumber}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Email",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer min-w-[200px]">{`${value?.email}`}</span>
                </div>
              }
            </>
          );
        },
      },
      // Add additional columns based on the condition
      ...(permissions?.includes("APPROVE DISTRIBUTOR")
        ? [
            {
              Header: " ",
              accessor: (row, index) => (
                <div className="flex justify-end">
                  <div
                    className="cursor-pointer hover:bg-[#CDDEFF] w-[20px]"
                    onClick={() =>
                      handleEdit(
                        row,
                        "channelpartner",
                        3,
                        "Edit Channel Partner"
                      )
                    }
                  >
                    <Tooltip title="Add" placement="right">
                      {CENGAGE_SAMS_SVGS.editIconSvg}
                    </Tooltip>
                  </div>
                </div>
              ),
            },
          ]
        : []),
    ];

    return columns;
  }, []);

  const handleEdit = (row, value, index, header) => {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        <ChannelPartner
          showHeader={false}
          isEditable={true}
          HandleEdit={() => {
            setParams((pre) => {
              return { ...pre, pageNo: 0 };
            });
          }}
        />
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
          Browse Channel Partner
        </h1>
      </div>
      <div className="flex justify-between">
        <SearchBar
          placeholder="Search Channel Partner..."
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
          columns={BrowseDistributorColumn}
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
    </div>
  );
};

export default BrowseDistributor;
