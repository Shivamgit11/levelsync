import React, { useState } from "react";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import SpinnerLoader from "../../components/Common/Spinner";

function DashboardCardSeparater({
  title = "",
  tableHeaders,
  tableData,
  Isloading = false,
  isSeparate = false,
}) {
  const [expandedRowIndex, setexpandedRowIndex] = useState();

  return (
    <div className="min-h-[400px] max-h-[400px] overflow-auto col-span-full xl:col-span-6 bg-white dark:bg-[#000000] shadow-lg rounded-sm border border-slate-200 dark:border-slate-700">
      {title && (
        <header className="px-5 py-4 border-b border-slate-100 dark:border-slate-700">
          <h2 className="font-semibold text-[#000000] dark:text-slate-100 uppercase">
            {title}
          </h2>
        </header>
      )}

      {Isloading ? (
        <SpinnerLoader loading={true} />
      ) : (
        <div className="px-5 ">
          {tableData?.map((item, index) => (
            <div
              className={` py-3 border-table-separater flex items-center  flex-col	   ${
                expandedRowIndex !== index && "h-[52px]"
              } `}
              key={index}
            >
              <div className="flex justify-between w-[100%]">
                <div className="flex items-start  main_bg_imp crm_table_body2 text-sm  font-medium">
                  {item?.value}
                </div>
                {item?.additional?.length > 0 && (
                  <div
                    className="cursor-pointer"
                    onClick={() => {
                      setexpandedRowIndex(
                        expandedRowIndex === index ? null : index
                      );
                    }}
                  >
                    {expandedRowIndex === index ? (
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
                )}
              </div>
              {expandedRowIndex === index && (
                <div className="overflow-x-auto w-[100%] grow transition delay-150 duration-300 ease-in-out">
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

                    {expandedRowIndex === index && (
                      <tbody className="text-sm font-medium divide-y divide-slate-100 dark:divide-slate-700">
                        {item?.additional?.length > 0 &&
                          tableHeaders?.length > 0 &&
                          item?.additional.map((row, index) => (
                            <tr
                              key={index}
                              style={{
                                height: "52px",
                              }}
                            >
                              {tableHeaders.map((column, colIndex) => (
                                <td
                                  key={colIndex}
                                  className={`main_bg_imp crm_table_body2 p-2`}
                                >
                                  {/* {row?.[column?.key]} */}
                                  {column.Cell
                                    ? column.Cell(row, index)
                                    : row[column?.key]}
                                </td>
                              ))}
                            </tr>
                          ))}
                      </tbody>
                    )}
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Chart built with Chart.js 3 */}
    </div>
  );
}

export default DashboardCardSeparater;
