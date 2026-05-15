import React, { useEffect, useMemo, useState } from "react";
import { BrowseUnivetsityOptionSearchSelect } from "./HelpersBrowse";
import FormElement from "../Common/Formelement";
import TableLayout from "../Common/TableLayout";
import SearchBar from "../Common/SearchBar";
import useSearch from "../../utils/CustomHooks/useSearch";
import { BROWSE_BOOK_ADOPTION } from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import { useDispatch, useSelector } from "react-redux";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import BookAdoption from "../Action/BookAdoption";
import moment from "moment";

const BrowseBooksAdoption = () => {
  const [searchValue, setSearchValue] = useState();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_BOOK_ADOPTION, // Url
      {
        pageNo: 0,
        rowSize: 12,
        searchText: "",
      }, //Params Value
      "get" // Method
    );

  const dispatch = useDispatch();
  const BrowseBookAdoptionColumn = useMemo(
    () => [
      {
        Header: "Adopted Title",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {/* {`${value?.title}`}{" "} */}
                    <WordWrapEllipse MaxWidth={"200px"} Text={value?.title} />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "University/Institute",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.instName}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Professor Name",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.profName}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Adopted QUantity",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.quantity}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Adoption Month and Year",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {moment(value?.adoptionMonth).format("MMMM YYYY")}
                  </span>
                </div>
              }
            </>
          );
        },
      },

      {
        Header: "Details By",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.submitby}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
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
      },
    ],
    []
  );

  const editHandler = (value) => {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        <BookAdoption
          showHeader={false}
          FromBrowse={true}
          HandleClose={() => {
            setParams((pre) => {
              return { ...pre, searchText: searchValue };
            });
          }}
        />
      )
    );
    dispatch(
      setModalData({
        size: 1000,
        data: value,
        header: "Edit Book Adoption",
      })
    );
  };

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Book Adoption
        </h1>
      </div>

      <div className="flex ">
        <SearchBar
          placeholder="Search Book Adoption..."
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
          columns={BrowseBookAdoptionColumn}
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

export default BrowseBooksAdoption;
