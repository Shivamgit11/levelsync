import React, { useEffect, useState, useMemo } from "react";
import { useTable } from "react-table";
import moment from "moment";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction";
import SpinnerLoader from "./Spinner";
import useSearch from "../../utils/CustomHooks/useSearch";
import TableLayout from "./TableLayout";
import CustomPagination from "./CustomPagination";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";

const SvgIcon = () => (
  <div className="cursor-pointer addition_button w-[30px] h-[30px] rounded-[4px] flex items-center justify-center svgParent">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 50 50"
      className="hover:fill-white"
    >
      <path
        className="svgchild"
        d="M 28.875 0 C 28.855469 0.0078125 28.832031 0.0195313 28.8125 0.03125 L 0.8125 5.34375 C 0.335938 5.433594 -0.0078125 5.855469 0 6.34375 L 0 43.65625 C -0.0078125 44.144531 0.335938 44.566406 0.8125 44.65625 L 28.8125 49.96875 C 29.101563 50.023438 29.402344 49.949219 29.632813 49.761719 C 29.859375 49.574219 29.996094 49.296875 30 49 L 30 44 L 47 44 C 48.09375 44 49 43.09375 49 42 L 49 8 C 49 6.90625 48.09375 6 47 6 L 30 6 L 30 1 C 30.003906 0.710938 29.878906 0.4375 29.664063 0.246094 C 29.449219 0.0546875 29.160156 -0.0351563 28.875 0 Z M 28 2.1875 L 28 6.53125 C 27.867188 6.808594 27.867188 7.128906 28 7.40625 L 28 42.8125 C 27.972656 42.945313 27.972656 43.085938 28 43.21875 L 28 47.8125 L 2 42.84375 L 2 7.15625 Z M 30 8 L 47 8 L 47 42 L 30 42 L 30 37 L 34 37 L 34 35 L 30 35 L 30 29 L 34 29 L 34 27 L 30 27 L 30 22 L 34 22 L 34 20 L 30 20 L 30 15 L 34 15 L 34 13 L 30 13 Z M 36 13 L 36 15 L 44 15 L 44 13 Z M 6.6875 15.6875 L 12.15625 25.03125 L 6.1875 34.375 L 11.1875 34.375 L 14.4375 28.34375 C 14.664063 27.761719 14.8125 27.316406 14.875 27.03125 L 14.90625 27.03125 C 15.035156 27.640625 15.160156 28.054688 15.28125 28.28125 L 18.53125 34.375 L 23.5 34.375 L 17.75 24.9375 L 23.34375 15.6875 L 18.65625 15.6875 L 15.6875 21.21875 C 15.402344 21.941406 15.199219 22.511719 15.09375 22.875 L 15.0625 22.875 C 14.898438 22.265625 14.710938 21.722656 14.5 21.28125 L 11.8125 15.6875 Z M 36 20 L 36 22 L 44 22 L 44 20 Z M 36 27 L 36 29 L 44 29 L 44 27 Z M 36 35 L 36 37 L 44 37 L 44 35 Z"
      />
    </svg>
  </div>
);

const ExpandedTable = ({
  columns,
  Api,
  ParentData,
  Params = "instId",
  ParentParams = "instID",
  isDownloadPdf = false,
  DownloadParentParams = "userId",
  DownloadPdfApi,
}) => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      Api, // Url
      {
        [Params]: ParentData?.[ParentParams],
        pageNo: 0,
        startDate: moment().subtract(30, "days").format("YYYY-MM-DD"),
        endDate: moment().format("YYYY-MM-DD"),
      }, //Params Value
      "get" // Method
    );

  const [formData, setformData] = useState({
    startDate: moment().subtract(30, "days").format("YYYY-MM-DD"),
    endDate: moment().format("YYYY-MM-DD"),
  });

  const downloadBook = async (values, data) => {
    if (!params?.startDate && !params?.endDate) {
      toast.error("Please Select StartDate and End Date");
    }
    try {
      const fileType = values;
      const _data = {
        [Params]: ParentData?.[ParentParams],
        startDate: params?.startDate,
        endDate: params?.endDate,
        // fileType,
      };

      // Determine the appropriate URL path and file type
      const fileExtension = fileType === "excel" ? "xlsx" : "pdf";
      const responseType =
        fileType === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";

      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: `${DownloadPdfApi}?${DownloadParentParams}=${ParentData?.[ParentParams]}&startDate=${params?.startDate}&endDate=${params?.endDate}`,
        ISRETURNABLE: false,
        IsBlob: true,
        Type: "param",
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

  return (
    <div>
      <div className="flex justify-end p-2 gap-2">
        <div className="flex gap-2">
          <input
            type="date"
            value={formData?.startDate}
            className="contactsearchiconofrext bg-[#F5F5F5] cursor-pointer"
            onChange={(e) => {
              setformData((prev) => ({
                ...prev,
                startDate: e.target.value,
              }));
              setParams((pre) => {
                return { ...pre, startDate: e.target.value };
              });
            }}
          />
          _
          <input
            type="date"
            value={formData?.endDate}
            className="contactsearchiconofrext bg-[#F5F5F5] cursor-pointer"
            // max={moment().format("YYYY-MM-DD")}
            onChange={(e) => {
              setformData((prev) => ({
                ...prev,
                endDate: e.target.value,
              }));
              setParams((pre) => {
                return { ...pre, endDate: e.target.value };
              });
            }}
          />
        </div>
        {isDownloadPdf && (
          <div
            className="cursor-pointer addition_button w-[30px] h-[30px] rounded-[4px] flex items-center justify-center svgParent"
            onClick={() => {
              downloadBook("excel", "values");
            }}
          >
            <SvgIcon />
          </div>
        )}
      </div>
      {/* <table
        {...getTableProps()}
        className="table-theme-1 table-auto tableclass bg-white dark:bg-black dark:text-gray-300  "
        cellSpacing={5}
      >
        <thead className="tableheaddesign">
          {headerGroups.map((headerGroup) => (
            <tr
              {...headerGroup.getHeaderGroupProps()}
              className="border-b border-solid border-gray-100 dark:border-gray-500"
            >
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps()}
                  className="tablehdesing"
                  style={{
                    minWidth: column?.MinWidth,
                    maxWidth: column?.MaxWidth,
                  }}
                >
                  <div className="tableHeaderTextSort divinsdietablehead uppercase">
                    {column.render("Header")}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {loadingdata ? (
            <tr className="border-b border-solid border-gray-100 dark:border-gray-500">
              <td
                colSpan={columns.length}
                className="text-center min-h-[200px] h-[200px]"
              >
                <SpinnerLoader loading={loadingdata} />
              </td>
            </tr>
          ) : tableData.length > 0 ? (
            rows.map((row) => {
              prepareRow(row);
              return (
                <tr
                  {...row.getRowProps()}
                  className="border-b border-solid border-gray-100 dark:border-gray-500"
                >
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()} className="tablebodydesing">
                      {cell.render("Cell")}
                    </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr className="border-b border-solid border-gray-100 dark:border-gray-500">
              <td colSpan={columns.length} className="text-center">
                <div className="flex justify-center items-center min-h-[200px] ng-white dark:bg-gray-300">
                  <div className="text-center">
                    <div className="mb-4 flex justify-center">
                      {CENGAGE_SAMS_SVGS?.nodataFound}
                    </div>
                    <p className="text-lg font-semibold text-gray-800">
                      No Data Found!
                    </p>
                  </div>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table> */}
      <div className="mt-[1%] overflow-auto">
        <TableLayout columns={columns} data={data ?? []} loading={loading} />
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

export default ExpandedTable;
