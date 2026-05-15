import React, { useMemo, useState } from "react";
import TableLayout from "../Common/TableLayout";
import useSearch from "../../utils/CustomHooks/useSearch";
import { BROWSE_SALES_PIPELINE } from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import SearchBar from "../Common/SearchBar";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import SalesPipeLine from "../Action/SalesPipeline";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";

const BrowseSalesPipeline = () => {
  const [searchValue, setSearchValue] = useState();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_SALES_PIPELINE,
      {
        pageNo: 0,
        rowSize: 12,
        searchText: "",
      },
      "get"
    );
  const { permissions } = useSelector((state) => state?.auth);
  const dispatch = useDispatch();

  const BrowsePipeLineUserColumn = useMemo(() => {
    const columns = [
      {
        Header: "Name",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.userName}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "BookTitle",
        accessor: (Value) => {
          return (
            <span className="emailLowerCase">
              {/* {Value?.title}{" "} */}
              <WordWrapEllipse MaxWidth={"200px"} Text={Value?.title} />{" "}
            </span>
          );
        },
      },
      {
        Header: "Institute",
        accessor: (value) => {
          return (
            <>
              {
                <span>
                  {/* {value?.instituteName}{" "} */}
                  <WordWrapEllipse
                    MaxWidth={"200px"}
                    Text={value?.instituteName}
                  />{" "}
                </span>
              }
            </>
          );
        },
      },
      {
        Header: "SALES FORECAST (AMOUNT) ",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.salesForecast}`}</p>
            </div>
          );
        },
      },
      {
        Header: "Quantity",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.enrollmentSize}`}</p>
            </div>
          );
        },
      },
      {
        Header: "Month",
        accessor: (value) => {
          return (
            <div>
              <p> {moment(value.monthOfSale).format("MMMM-YYYY")}</p>
            </div>
          );
        },
      },
    ];

    if (permissions?.includes("SHOW PIPELINE")) {
      columns.push({
        Header: "Edit",
        accessor: (value) => {
          return (
            <div
              style={{ width: "3rem" }}
              onClick={() => editHandler(value)}
              className="cursor-pointer"
            >
              {CENGAGE_SAMS_SVGS.editIconSvg}
            </div>
          );
        },
      });
    }

    return columns;
  });

  const editHandler = (value) => {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        <SalesPipeLine
          showHeader={false}
          FromBrowse={true}
          HandleCLose={() => {
            setParams((pre) => {
              return {
                ...pre,
                searchText: searchValue ?? "",
              };
            });
          }}
        />
      )
    );
    dispatch(
      setModalData({
        size: 1000,
        data: value,
        header: "Edit SalesPipeline",
      })
    );
  };

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Sales Pipeline
        </h1>
      </div>

      <div className="flex gap-0">
        {" "}
        <SearchBar
          placeholder="Search Sales Pipeline..."
          searchValue={searchValue}
          setSearchValue={(value) => {
            setParams((pre) => {
              return {
                ...pre,
                searchText: value?.trim(),
                // criteria: criteriavalue,
              };
            });
            setSearchValue(value);
          }}
        />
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

export default BrowseSalesPipeline;
