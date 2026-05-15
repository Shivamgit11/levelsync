import React, { useState } from "react";
import { useTable, useResizeColumns, useSortBy } from "react-table";
import SpinnerLoader from "./Spinner";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ExpandedTable from "./ExpandableTable";
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css"; // theme css file
import { COMMON_API_GET_FUNCTION } from "../../utils/Services/apifunction";
import moment from "moment";

const TableLayout = ({
  columns = [], // Default to empty array if undefined
  data = [], // Default to empty array if undefined
  loading = false,
  isExpandable = false,
  InsideTabUrl,
  insideTableColumns = [],
  Params,
  ParentParams  = "instID",
  isDownloadPdf,
  DownloadParentParams='userId',
  DownloadPdfApi,
}) => {
  const [expandedRowIndex, setexpandedRowIndex] = useState(null);

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable(
      {
        columns,
        data,
        useResizeColumns,
        initialState: { sortBy: [] },
      },
      useSortBy
    );

  return (
    <div className="overflow-auto">
      <table
        className="table-theme-1 table-auto tableclass bg-white dark:bg-black dark:text-gray-300"
        {...getTableProps()}
        cellSpacing={5}
      >
        <thead className="tableheaddesign">
          {headerGroups.map((headerGroup, index) => (
            <tr
              {...headerGroup.getHeaderGroupProps()}
              key={index}
              className="border-b border-solid border-gray-100 dark:border-gray-500"
            >
              {headerGroup.headers.map((column, index) => (
                <th
                  {...column.getHeaderProps()}
                  key={index}
                  className="tablehdesing"
                  style={{
                    minWidth: column?.MinWidth,
                    maxWidth: column?.MaxWidth,
                  }}
                >
                  <div className="tableHeaderTextSort divinsdietablehead">
                    {column.render("Header")}
                  </div>
                </th>
              ))}
              {isExpandable && (
                <th className="tablehdesing">
                  <div className="tableHeaderTextSort divinsdietablehead">
                    &nbsp;
                  </div>
                </th>
              )}
            </tr>
          ))}
        </thead>
        {loading ? (
          <tbody>
            <tr className="border-b border-solid border-gray-100 dark:border-gray-500">
              <td colSpan={columns.length + 1}>
                <SpinnerLoader loading={true} />
              </td>
            </tr>
          </tbody>
        ) : data?.length > 0 ? (
          <tbody {...getTableBodyProps()}>
            {rows.map((row, index) => {
              prepareRow(row);
              return (
                <React.Fragment key={index}>
                  {/* Main Row */}
                  <tr
                    {...row.getRowProps()}
                    className="border-b border-solid border-gray-100 dark:border-gray-500"
                  >
                    {row.cells.map((cell, index) => (
                      <td
                        {...cell.getCellProps()}
                        key={index}
                        className="tablebodydesing"
                      >
                        {cell?.render("Cell")}
                      </td>
                    ))}
                    {isExpandable && (
                      <td className="tablebodydesing cursor-pointer">
                        <div
                          onClick={() => {
                            // if (expandedRowIndex === index) {
                            //   setexpandedRowIndex();
                            // }
                            setexpandedRowIndex((prev) =>
                              prev === row?.original[ParentParams]
                                ? null
                                : row?.original[ParentParams]
                            );
                          }}
                        >
                          {expandedRowIndex === row?.original[ParentParams] ? (
                            <ArrowDropUpIcon
                              fontSize="large"
                              className="bg_common_input bg_common_hw_icons"
                            />
                          ) : (
                            <ArrowDropDownIcon
                              fontSize="large"
                              className="bg_common_input bg_common_hw_icons"
                            />
                          )}
                        </div>
                      </td>
                    )}
                  </tr>

                  {/* Expanded Row Content */}
                  {expandedRowIndex === row?.original[ParentParams] &&
                    isExpandable && (
                      <tr className="p-2">
                        <td
                          colSpan={columns.length + 1}
                          className="p-4 rounded-sm	"
                          style={{
                            border: "1px solid #CDDEFF",
                            borderRadius: "4px",
                            maxWidth: "80vw",
                            overflow: "auto",
                          }}
                        >
                          <ExpandedTable
                            columns={insideTableColumns}
                            loading={loading}
                            data={data}
                            ParentData={row.original}
                            Api={InsideTabUrl}
                            Params={Params}
                            ParentParams={ParentParams}
                            isDownloadPdf={isDownloadPdf}
                            DownloadPdfApi={DownloadPdfApi}
                            DownloadParentParams={DownloadParentParams}
                          />
                        </td>
                      </tr>
                    )}
                </React.Fragment>
              );
            })}
          </tbody>
        ) : (
          <tbody>
            <tr className="border-b border-solid border-gray-[#A3A1A4] dark:border-gray-[#454545]">
              <td colSpan={columns.length + 1}>
                <div className="flex justify-center items-center min-h-[200px] bg-gray-[#A3A1A4]">
                  <div className="text-center">
                    <div className="mb-4 flex justify-center">
                      {CENGAGE_SAMS_SVGS?.nodataFound}
                    </div>
                    <p className="text-lg font-semibold text-gray-[#000000]">
                      No Data Found!
                    </p>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        )}
      </table>
    </div>
  );
};

export default TableLayout;
