import React, { useMemo, useState } from "react";
import { BrowseUnivetsityOptionSearchSelect } from "./HelpersBrowse";
import FormElement from "../Common/Formelement";
import TableLayout from "../Common/TableLayout";
import useSearch from "../../utils/CustomHooks/useSearch";
import { GET_BROWSE_COURSES } from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import SearchBar from "../Common/SearchBar";
import { useDispatch, useSelector } from "react-redux";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import CourseComponent from "../Action/ActionCourse";

const BrowseCourse = () => {
  const [searchValue, setSearchValue] = useState();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      GET_BROWSE_COURSES,
      {
        rowSize: 12,
        pageNo: 0,
      },
      "get"
    );
  const { permissions } = useSelector((state) => state?.auth);
  const dispatch = useDispatch();

  const BrowseDepartmentColumn = useMemo(() => {
    const columns = [
      {
        Header: "Course Name",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.course}`}</span>
                </div>
              }
            </>
          );
        },
      },
    ];
    if (permissions?.includes("EDIT COURSE")) {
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
        <CourseComponent showHeader={false} FromBrowse={true} IsEdit={true} />
      )
    );
    dispatch(
      setModalData({
        size: 1000,
        data: value,
        header: "Edit Course",
      })
    );
  };

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Course
        </h1>
      </div>
      <div className="flex justify-between">
        <SearchBar
          placeholder="Search Course..."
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

export default BrowseCourse;
