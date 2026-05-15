import React, { useEffect, useMemo, useState } from "react";
import TableLayout from "../Common/TableLayout";
import { useDispatch, useSelector } from "react-redux";
import useSearch from "../../utils/CustomHooks/useSearch";
import { GETBROWSEDATE } from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import SearchBar from "../Common/SearchBar";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import ActionDepartMent from "../Action/ActionDepartment";

import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";

const BrowseDepartment = () => {
  const [searchValue, setSearchValue] = useState();

  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      GETBROWSEDATE,
      {
        rowSize: 12,
        pageNo: 0,
      },
      "get"
    );
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state?.auth);

  const BrowseDepartmentColumn = useMemo(() => {
    const columsn = [
      {
        Header: "Department",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.deptName}`}</span>
                </div>
              }
            </>
          );
        },
      },
    ];

    if (permissions?.includes("EDIT DEPARTMENT")) {
      columsn.push({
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
    return columsn;
  });

  const editHandler = (value) => {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(<ActionDepartMent showHeader={false} FromBrowse={true} />)
    );
    dispatch(
      setModalData({
        size: 1000,
        data: value,
        header: "Edit Department",
      })
    );
  };

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Departments
        </h1>
      </div>

      <div className="flex justify-between">
        <SearchBar
          placeholder="Search Department..."
          searchValue={searchValue}
          setSearchValue={(value) => {
            setParams((pre) => {
              return { ...pre, searchText: value?.trim() };
            });
            setSearchValue(value);
          }}
        />
      </div>
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowseDepartmentColumn}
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

export default BrowseDepartment;
