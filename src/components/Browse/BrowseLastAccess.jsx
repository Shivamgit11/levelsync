import React, { Fragment, useMemo, useState } from "react";
import SimpleHeading from "../Common/Controls/Headings/SimpleHeading";
import TableLayout from "../Common/TableLayout";
import CustomPagination from "../Common/CustomPagination";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  BROWSE_LAST_ACCESS,
  BROWSE_LEVELS,
  DOWNLOAD_BOOKS,
  DOWNLOAD_LAST_ACCESS_DATA,
} from "../../utils/Services/apiroutes";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import moment from "moment";
import { COMMON_API_GET_FUNCTION } from "../../utils/Services/apifunction";
import SearchBar from "../Common/SearchBar";

const BrowseLastAccess = () => {
  const [searchValue, setSearchValue] = useState();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_LAST_ACCESS,
      {
        pageNo: 0,
        rowSize: 12,
      },
      "get"
    );
  const BrowseLastAccessColumn = useMemo(() => {
    const columns = [
      {
        Header: "EmailId",
        accessor: (value) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.emailId}`}</span>
          </div>
        ),
      },
      {
        Header: "Last Access Time",
        accessor: (value) => (
          <span className="emailLowerCase">
            {" "}
            {moment(new Date(value?.timestamp)).format(
              "ddd MMM DD YYYY h:mm A"
            )}
          </span>
        ),
      },
      {
        Header: "Name",
        accessor: (value) => (
          <span>
            <WordWrapEllipse MaxWidth={"200px"} Text={value?.name} />
          </span>
        ),
      },
    ];

    return columns;
  }, []);

  const downloadBook = async () => {
    try {
      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: DOWNLOAD_LAST_ACCESS_DATA,
        ISRETURNABLE: false,
        IsBlob: true,
        IsFullReturn: true,
      });
      let fileName = "lastaccess.xlsx"; // Default file name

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

  return (
    <Fragment>
      <SimpleHeading title={"Last Access"} />
      <div className=" flex justify-between gap-2 ">
        <div className="flex ">
          <SearchBar
            placeholder="Search Last Access..."
            searchValue={searchValue}
            setSearchValue={(value) => {
              setParams((pre) => {
                return { ...pre, searchText: value?.trim() };
              });
              setSearchValue(value);
            }}
          />
        </div>
        <button className="normalbuttondesing h-[38px]" onClick={downloadBook}>
          Download
        </button>
      </div>
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowseLastAccessColumn}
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
    </Fragment>
  );
};

export default BrowseLastAccess;
