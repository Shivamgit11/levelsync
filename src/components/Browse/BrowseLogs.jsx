import React, { Fragment, useMemo, useState } from "react";
import SearchableDropdown from "../Common/FilterSelect";
import SearchBar from "../Common/SearchBar";
import moment from "moment";
import useSearch from "../../utils/CustomHooks/useSearch";
import { BROWSE_LOGS } from "../../utils/Services/apiroutes";
import TableLayout from "../Common/TableLayout";
import CustomPagination from "../Common/CustomPagination";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import DonutChart from "./PieChartExamples";
const selectoption = [
  {
    select: false,
    name: "Send",
    value: "Send",
  },
  {
    select: true,
    name: "Delivery",
    value: "Delivery",
  },
  {
    select: true,
    name: "Open",
    value: "Open",
  },
  {
    select: true,
    name: "Click",
    value: "Click",
  },
  {
    select: true,
    name: "Bounce",
    value: "Bounce",
  },
  {
    select: true,
    name: "Complaint",
    value: "Complaint",
  },
  {
    select: true,
    name: "Reject",
    value: "Reject",
  },
  {
    select: true,
    name: "Rendering Failure",
    value: "RenderingFailure",
  },
  {
    select: true,
    name: "Blocked",
    value: "Blocked",
  },
  {
    select: true,
    name: "Deferred",
    value: "Deferred",
  },
];

const BrowseLogs = () => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_LOGS,
      {
        // endDate: moment().format("YYYY-MM-DD"),
        // startDate: moment().subtract(90, "days").format("YYYY-MM-DD"),
        pageNo: 0,
        rowSize: 12,
        // emailStatus: "open",
      },
      "get"
    );

  const BrowseLogsColumn = useMemo(() => {
    const columns = [
      {
        Header: "Sended To",
        accessor: (value) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.toEmail}`}</span>
          </div>
        ),
      },
      {
        Header: "Sended On",
        accessor: (value) => (
          <span className="emailLowerCase">
            {" "}
            {moment(new Date(value?.sendedDate)).format(
              "ddd MMM DD YYYY h:mm A"
            )}
          </span>
        ),
      },
      {
        Header: "subject",
        accessor: (value) => (
          <span>
            <WordWrapEllipse MaxWidth={"200px"} Text={value?.subject} />
          </span>
        ),
      },
      {
        Header: "status",
        accessor: (value) => (
          <span>
            <WordWrapEllipse MaxWidth={"200px"} Text={value?.status} />
          </span>
        ),
      },
    ];

    return columns;
  }, []);

  return (
    <div>
      {" "}
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Logs
        </h1>
      </div>


      <div className="flex justify-between">
        <div>
          {" "}
          <SearchableDropdown
            placeholdervalue={"Select Inventory Type"}
            onchange={(e) => {
              setParams((pre) => {
                return { ...pre, emailStatus: e.target.value };
              });
            }}
            optionvalue={selectoption}
            showSearchIcon={false}
            FieldWidth={"300px"}
          />
        </div>
        <div>
          {" "}
          {/* <div className="flex gap-2">
            <div>
              {" "}
              <SearchBar
                placeholder="Search database..."
                searchValue={params?.startDate}
                setSearchValue={(value) => {
                  setParams((prev) => ({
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
                searchValue={params?.endDate}
                setSearchValue={(value) => {
                  setParams((prev) => ({
                    ...prev,
                    endDate: value?.trim(),
                  }));
                }}
              />
            </div>
          </div> */}
        </div>
      </div>
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowseLogsColumn}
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

export default BrowseLogs;
