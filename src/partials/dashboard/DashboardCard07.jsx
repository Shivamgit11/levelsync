import React, { Fragment, useEffect, useState } from "react";
import SpinnerLoader from "../../components/Common/Spinner";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction";
import Button from "../../components/Common/Buttons/Default";
import PrintDetails from "./PrintDetails";

function DashboardCard07({
  title = "something",
  tableHeaders,
  tableData,
  Isloading,
  isAdditional = false,
  inSideHeader = [],
  MinHeight = 400,
  InsideTabUrl,
  Action,
  expandedRowIndexData = [],
  isPrintDetails = false,
  isPrintCoverLetter = false,
}) {
  const [expandedRowIndex, setExpandedRowIndex] =
    useState(expandedRowIndexData); // To track which row is clicked
  const [insideloading, setinsideloadign] = useState(false);
  const [insideTableData, setinsideTableData] = useState({});
  const [openPrintSection, setOpenPrintSection] = useState(false);
  const [printData, setPrintData] = useState({});

  const handleInsideTableData = async ({ value, index }) => {
    try {
      if (expandedRowIndex?.includes(value?.bookRequestId)) {
        setExpandedRowIndex((prev) =>
          prev.filter((item) => item !== value?.bookRequestId)
        );
        return;
      }
      setExpandedRowIndex([...expandedRowIndex, value?.bookRequestId]);

      setinsideloadign((prev) => ({
        ...prev,
        [value.bookRequestId]: true,
      }));
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: InsideTabUrl,
        Type: "body",
        Data: {
          addId: value?.addressId,
          shipTo: value?.shipTo,
          requestedBy: value?.useId,
          action: Action,
        },
      });
      setinsideloadign((prev) => ({
        ...prev,
        [value.bookRequestId]: false,
      }));
      setinsideTableData((prev) => ({
        ...prev,
        [value.bookRequestId]: result?.res?.object
          ? result?.res?.object?.map((item) => ({
              ...item,
              validatioBookRequestId: value.bookRequestId,
            }))
          : [],
      }));
    } catch (err) {
      setinsideloadign((prev) => ({
        ...prev,
        [value.bookRequestId]: false,
      }));

      console.error(err);
    }
  };

  const handlePrinteDetails = async ({ InsideData, ParentData }) => {
    setPrintData({
      InsideData: InsideData,
      ParentData: ParentData,
      inSideHeader: inSideHeader,
      Type: 1,
    });
    setOpenPrintSection(true);
    setTimeout(() => {
      window.print();
    }, 200);
  };

  const handlePrintCoverLetter = async ({ InsideData, ParentData }) => {
    setPrintData({
      InsideData: InsideData,
      ParentData: ParentData,
      inSideHeader: inSideHeader,
      Type: 2,
    });
    setOpenPrintSection(true);
    setTimeout(() => {
      window.print();
    }, 200);
  };

  // useEffect(() => {
  //   setExpandedRowIndex(expandedRowIndexData);
  // }, [expandedRowIndexData]);

  return (
    <div
      className={`col-span-full xl:col-span-6 bg-white dark:bg-[#000000] shadow-lg rounded-sm border border-slate-200 dark:border-slate-700 max-h-[${MinHeight}px] min-h-[${MinHeight}px] overflow-y-auto`}
      style={{
        minHeight: `${MinHeight}px`,
        maxHeight: `${MinHeight}px`,
      }}
    >
      {title && (
        <header className="px-5 py-4 border-b border-slate-100 dark:border-slate-700">
          <h2 className="font-semibold text-[#000000] dark:text-slate-100 uppercase">
            {title}
          </h2>
        </header>
      )}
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
                {isAdditional && <th className="p-2" />}
              </tr>
            </thead>
            {/* Table body */}
            {Isloading ? (
              <tbody>
                {/* Your other table rows */}
                <tr className="border-b border-solid border-gray-100 dark:border-gray-500">
                  <td colSpan={tableHeaders.length + 1}>
                    <SpinnerLoader loading={true} />
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody className="text-sm font-medium divide-y divide-slate-100 dark:divide-slate-700  border-[#3942B0] ">
                {tableData?.length > 0 &&
                  tableHeaders?.length > 0 &&
                  tableData.map((row, rowIndex) => (
                    <Fragment key={rowIndex}>
                      <tr
                        style={{
                          height: "52px",
                        }}
                      >
                        {tableHeaders.map((column, colIndex) => (
                          <td
                            key={colIndex}
                            className={`main_bg_imp crm_table_body2 p-2`}
                          >
                            {column.Cell
                              ? column.Cell(row, rowIndex)
                              : row[column?.key]}
                          </td>
                        ))}
                        {isAdditional && (
                          <td
                            className={`main_bg_imp crm_table_body2 cursor-pointer p-2   `}
                            onClick={() => {
                              handleInsideTableData({
                                value: row,
                                index: rowIndex,
                              });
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
                      {expandedRowIndex?.includes(row?.bookRequestId) && (
                        <tr>
                          <td
                            colSpan={
                              tableHeaders.length + (isAdditional ? 1 : 0)
                            }
                          >
                            {/* Expanded content in a new row */}
                            <div className="">
                              <table className="table-auto w-full dark:text-slate-300 border border-[#CDDEFF] rounded-[4px] border-separate shadow-sm">
                                {/* Table header */}
                                <thead className="text-xs uppercase text-[#A3A1A4] dark:text-slate-500 bg-slate-50 dark:bg-slate-700 dark:bg-opacity-50 rounded-sm">
                                  <tr>
                                    {inSideHeader?.map((header, index) => (
                                      <th key={index} className="p-2">
                                        <div className="font-semibold text-left">
                                          {header?.title}
                                        </div>
                                      </th>
                                    ))}
                                  </tr>
                                </thead>

                                {/* Table body */}
                                {insideloading?.[row.bookRequestId] ? (
                                  <tbody>
                                    <tr className="border-b border-solid border-gray-100 dark:border-gray-500">
                                      <td colSpan={inSideHeader.length}>
                                        <SpinnerLoader loading={true} />
                                      </td>
                                    </tr>
                                  </tbody>
                                ) : (
                                  <tbody className="text-sm font-medium divide-y divide-slate-100 dark:divide-slate-700">
                                    {insideTableData?.[row.bookRequestId]
                                      ?.length > 0 &&
                                      inSideHeader?.length > 0 &&
                                      insideTableData?.[row.bookRequestId]?.map(
                                        (row, rowIndex) => (
                                          <React.Fragment key={rowIndex}>
                                            {/* Table Row */}
                                            <tr style={{ height: "52px" }}>
                                              {inSideHeader.map(
                                                (column, colIndex) => (
                                                  <td
                                                    key={colIndex}
                                                    className={`main_bg_imp crm_table_body2 p-2`}
                                                  >
                                                    {column.Cell
                                                      ? column.Cell(
                                                          row,
                                                          rowIndex
                                                        )
                                                      : row[column?.key]}
                                                  </td>
                                                )
                                              )}
                                            </tr>
                                          </React.Fragment>
                                        )
                                      )}
                                  </tbody>
                                )}

                                {/* Buttons outside the table body */}
                                {(isPrintDetails || isPrintCoverLetter) && (
                                  <tfoot>
                                    <tr>
                                      <td
                                        colSpan={inSideHeader.length}
                                        className="text-right p-2"
                                      >
                                        <div className="flex justify-end gap-2">
                                          {isPrintDetails && (
                                            <Button
                                              type="submit"
                                              text="Print Details"
                                              click={() => {
                                                handlePrinteDetails({
                                                  InsideData:
                                                    insideTableData?.[
                                                      row.bookRequestId
                                                    ],
                                                  ParentData: row,
                                                });
                                              }}
                                            />
                                          )}
                                          {isPrintCoverLetter && (
                                            <Button
                                              type="submit"
                                              text="Print Cover Letter"
                                              click={() => {
                                                handlePrintCoverLetter({
                                                  InsideData:
                                                    insideTableData?.[
                                                      row.bookRequestId
                                                    ],
                                                  ParentData: row,
                                                });
                                              }}
                                            />
                                          )}
                                        </div>
                                      </td>
                                    </tr>
                                  </tfoot>
                                )}
                              </table>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
              </tbody>
            )}
          </table>
        </div>
        <PrintDetails
          viewreport={openPrintSection}
          printData={printData}
          Type={printData?.Type}
        />
      </div>
    </div>
  );
}

export default DashboardCard07;
