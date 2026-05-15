import React, { useMemo, useState } from "react";
import TableLayout from "../Common/TableLayout";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  BROWSE_SALES_PIPELINE,
  BROWSE_SMS_EMAIL_COUNT,
} from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import WordWrapEllipse from "../Common/WordWrapEllipse";

import moment from "moment";

const BrowseSmsEmailCount = () => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_SMS_EMAIL_COUNT,
      {
        pageNo: 0,
        rowSize: 12,
        smsOrEmail: 1,
        startDate: moment().subtract(30, "days").format("YYYY-MM-DD"),
        endDate: moment().add(5, "days").format("YYYY-MM-DD"),
      },
      "get"
    );

  const BrowsePipeLineUserColumn = useMemo(() => {
    const columns = [
      {
        Header: "Date",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {moment(value?.date).format("YYYY-MM-DD HH:mm A")}
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "count",
        accessor: (Value) => {
          return (
            <span className="emailLowerCase">
              {/* {Value?.title}{" "} */}
              <WordWrapEllipse MaxWidth={"200px"} Text={Value?.count} />{" "}
            </span>
          );
        },
      },
      {
        Header: "Subject",
        accessor: (Value) => {
          return (
            <span className="emailLowerCase">
              {/* {Value?.title}{" "} */}
              <WordWrapEllipse MaxWidth={"300px"} Text={Value?.subject} />{" "}
            </span>
          );
        },
      },
      {
        Header: "Sended By",
        accessor: (value) => {
          return (
            <>
              {
                <span>
                  {/* {value?.instituteName}{" "} */}
                  <WordWrapEllipse
                    MaxWidth={"200px"}
                    Text={value?.userName}
                  />{" "}
                </span>
              }
            </>
          );
        },
      },
    ];

    return columns;
  });

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Sms/Email Count
        </h1>
      </div>
      <div className="flex justify-between gap-2">
        <div className=" ">
          <div className="flex gap-2">
            <button
              // key={index}
              className={`py-[0.25rem] px-[0.75rem] w-fit inline-flex items-center justify-center text-sm rounded-full border border-[#A3A1A4] ${
                params?.smsOrEmail === 1
                  ? "bg-gray-900 text-[#FFFFFF] "
                  : "bg-[#FFFFFF] text-[#454545] dark:[#A3A1A4]"
              } `}
              onClick={() => {
                setParams((pre) => {
                  return {
                    ...pre,
                    smsOrEmail: 1,
                  };
                });
              }}
            >
              Sms
            </button>
            <button
              // key={index}
              className={`py-[0.25rem] px-[0.75rem] w-fit inline-flex items-center justify-center text-sm rounded-full border border-[#A3A1A4] ${
                params?.smsOrEmail === 2
                  ? "bg-gray-900 text-[#FFFFFF] "
                  : "bg-[#FFFFFF] text-[#454545] dark:[#A3A1A4]"
              } `}
              onClick={() => {
                setParams((pre) => {
                  return {
                    ...pre,
                    smsOrEmail: 2,
                  };
                });
              }}
            >
              Email
            </button>
          </div>
        </div>
        <div className="flex gap-2">
          <input
            type="date"
            value={params?.startDate}
            className="contactsearchiconofrext bg-[#ffffff] cursor-pointer"
            onChange={(e) => {
              setParams((pre) => {
                return { ...pre, startDate: e.target.value };
              });
            }}
          />
          _
          <input
            type="date"
            value={params?.endDate}
            className="contactsearchiconofrext bg-[#ffffff] cursor-pointer"
            // max={moment().format("YYYY-MM-DD")}
            onChange={(e) => {
              setParams((pre) => {
                return { ...pre, endDate: e.target.value };
              });
            }}
          />
        </div>
      </div>

      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowsePipeLineUserColumn}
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

export default BrowseSmsEmailCount;
