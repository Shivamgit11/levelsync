import React, { useState } from "react";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import SpinnerLoader from "../../components/Common/Spinner";
import { useSelector } from "react-redux";
import DashboardCardSeparater from "./DashboardCardSeparate";
import DashboardTabBased from "./DashboardTabBased";
function DashboardCard06({
  title = "something",
  tableHeaders,
  tableData,
  Isloading = false,
  isSeparate = false,
  IsDivSeparater = false,
  ...props
}) {
  const [expandedRowIndex, setExpandedRowIndex] = useState(null); // To track which row is clicked
  const { permissions } = useSelector((state) => state.auth || {});

  if (props?.isTabBase) {
    return <DashboardTabBased TabDetails={props?.permissions} />;
  }

  if (IsDivSeparater)
    return (
      <DashboardCardSeparater
        title={title}
        tableHeaders={tableHeaders}
        tableData={tableData}
        Isloading={Isloading}
      />
    );
  return (
    <div
      className={` overflow-y-auto ${
        permissions?.includes("DASHBOARD SR") ||
        permissions?.includes("DASHBOARD RM") ||
        (permissions.includes("DASHBOARD AM") && !isSeparate)
          ? "col-span-10"
          : "col-span-6"
      } bg-white dark:bg-[#000000] shadow-lg rounded-sm border border-slate-200 dark:border-slate-700 min-h-[400px] max-h-[400px]`}
    >
      <header className="px-5 py-4 border-b border-slate-100 dark:border-slate-700">
        <h2 className="font-semibold text-[#000000] dark:text-slate-100 uppercase">
          {title}
        </h2>
      </header>
      <div className="p-3">
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="table-auto w-full dark:text-slate-300">
            {/* Table header */}
            <thead className="text-xs uppercase text-[#A3A1A4] dark:text-slate-500 bg-slate-50 dark:bg-slate-700 dark:bg-opacity-50 rounded-sm">
              <tr>
                {tableHeaders?.map((header, index) => (
                  <th key={index} className="p-2">
                    <div className="font-semibold text-left">
                      {header?.title}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            {/* Table body */}
            {Isloading ? (
              <tbody>
                {/* Your other table rows */}
                <tr className="border-b border-solid border-gray-100 dark:border-gray-500">
                  <td colSpan={tableHeaders.length}>
                    <SpinnerLoader loading={true} />
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody className="text-sm font-medium divide-y divide-slate-100 dark:divide-slate-700">
                {tableData?.map((row, rowIndex) => (
                  <React.Fragment key={rowIndex}>
                    {/* Main Row */}
                    <tr
                      style={{
                        height: "52px",
                      }}
                    >
                      {tableHeaders?.map((column, colIndex) => (
                        <td
                          key={colIndex}
                          className={`main_bg_imp crm_table_body2 p-2 `}
                        >
                          {column.Cell
                            ? column.Cell(row, rowIndex)
                            : row[column?.key]}
                        </td>
                      ))}
                      {row?.additional?.length > 0 && (
                        <td
                          className={`main_bg_imp crm_table_body2 cursor-pointer p-2 `}
                          onClick={() => {
                            setExpandedRowIndex(
                              expandedRowIndex === rowIndex ? null : rowIndex
                            );
                          }}
                        >
                          {expandedRowIndex === rowIndex ? (
                            <ArrowDropUpIcon
                              fontSize="large"
                              className="bg_common_input"
                            />
                          ) : (
                            <ArrowDropDownIcon
                              fontSize="large"
                              className="bg_common_input"
                            />
                          )}
                        </td>
                      )}
                    </tr>
                    {expandedRowIndex === rowIndex &&
                      row?.additional?.map((additionalRow, addRowIndex) => (
                        <tr
                          key={addRowIndex}
                          style={{
                            height: "52px",
                          }}
                          className={`ease-in duration-300  ${
                            addRowIndex === row?.additional?.length - 1 &&
                            "border_b_imp"
                          } ${addRowIndex === 0 && "border_t_imp"}`}
                        >
                          {tableHeaders?.map((column, colIndex) => (
                            <td
                              key={colIndex}
                              className={`main_bg_imp crm_table_body2 transition-all p-2	`}
                            >
                              {column.Cell
                                ? column.Cell(additionalRow, addRowIndex)
                                : additionalRow[column?.key]}
                            </td>
                          ))}
                        </tr>
                      ))}
                  </React.Fragment>
                ))}
              </tbody>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}

export default DashboardCard06;
