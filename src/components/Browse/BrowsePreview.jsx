import React, { Fragment, useMemo, useState } from "react";
import moment from "moment";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  BROWSE_LOGS,
  PREVIEW_EMAIL_LOGS,
} from "../../utils/Services/apiroutes";
import TableLayout from "../Common/TableLayout";
import CustomPagination from "../Common/CustomPagination";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import SearchBar from "../Common/SearchBar";
import { useNavigate } from "react-router-dom";

const BrowsePreviewLogs = () => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      PREVIEW_EMAIL_LOGS,
      {
        endDate: moment().add(90, 'days').format("YYYY-MM-DD"),
        startDate: moment().subtract(90, "days").format("YYYY-MM-DD"),
        pageNo: 0,
        rowSize: 12,
        // emailStatus: "open",
      },
      "get"
    );
  const navigate = useNavigate();
  const BrowsePreviewLogsColumn = useMemo(() => {
    const columns = [
      {
        Header: "Template Name",
        accessor: (value) => (
          <div
            className="cursor-pointer"
            onClick={() => {
              navigate(`/browse/preview-logs/${value?.templateId}`, {
                state: {
                  data: value,
                },
              });
            }}
          >
            <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.templateName}`}</span>
          </div>
        ),
      },
      {
        Header: "Sended On",
        accessor: (value) => (
          <span className="emailLowerCase">
            {" "}
            {moment(new Date(value?.date)).format("ddd MMM DD YYYY h:mm A")}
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
        Header: "Count",
        accessor: (value) => (
          <span>
            <WordWrapEllipse MaxWidth={"200px"} Text={value?.count} />
          </span>
        ),
      },
      {
        Header: "Sended By",
        accessor: (value) => (
          <span>
            <WordWrapEllipse MaxWidth={"200px"} Text={value?.userName} />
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
          Preview Logs
        </h1>
      </div>
      <div className="flex justify-end">
        <div>
          {" "}
          <div className="flex gap-2">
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
          </div>
        </div>
      </div>
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowsePreviewLogsColumn}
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

export default BrowsePreviewLogs;
