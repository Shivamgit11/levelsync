import React, { useEffect, useMemo, useState } from "react";
import { BrowseBooksOptionsearchselect } from "./HelpersBrowse";
import TableLayout from "../Common/TableLayout";
import useSearch from "../../utils/CustomHooks/useSearch";
import { BROWSE_BOOKS, DOWNLOAD_BOOKS } from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import {
  CircularProgress,
  FormControlLabel,
  IconButton,
  Switch,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
  COMMON_API_GET_FUNCTION,
  TOOGLEBOOKPRINTSTATUSAPI,
} from "../../utils/Services/apifunction";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setIsOpen, setModalBody } from "../../utils/Store/Modal/ModalSlice";
import DeleteModal from "../Common/Modals/DeleteModal/DeleteModal";
import { DELETENTRYOFTYPE } from "../../utils/Services/apiroutes";
import SearchBar from "../Common/SearchBar";
import SearchableDropdown from "../Common/FilterSelect";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
const printStatus = {
  Y: true,
  N: false,
};

const BrowseBooks = () => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_BOOKS,
      {
        criteria: "isbn",
        rowSize: 12,
        pageNo: 0,
        searchText: "",
      },
      "post"
    );
  const [bookId, setBookId] = useState(null);
  const navTo = useNavigate();
  const dispatch = useDispatch();
  const [searchValue, setSearchValue] = useState();
  const [criteria, searchCriteria] = useState("isbn");
  const { permissions } = useSelector((state) => state?.auth);

  async function outOfPrintHandler(val, id) {
    setLoading(true);
    setBookId(id);
    try {
      const res = await TOOGLEBOOKPRINTSTATUSAPI({ bookId: id });
      if (res.status === true) {
        toast.success(res.message);
        setParams({ ...params });
      }
    } catch (error) {
      toast.error(error);
    }
  }

  function editBookHandler(bookId) {
    navTo("/browse/editbook", {
      state: {
        id: bookId,
      },
    });
  }

  function deleteClickHandler(id) {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(() => (
        <DeleteModal
          setReload={() => setParams({ ...params })}
          url={DELETENTRYOFTYPE}
          params={{ id: id, type: "book" }}
        />
      ))
    );
  }

  const BroseBooksUserColumn = useMemo(() => {
    const columns = [
      {
        Header: "ISBN",
        accessor: (value) => {
          return (
            <div className="cursor-pointer">
              <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.isbn}`}</span>
            </div>
          );
        },
      },
      {
        Header: "Author",
        accessor: (value) => {
          return (
            <span className="emailLowerCase">
              <WordWrapEllipse MaxWidth={"300px"} Text={value?.author} />
            </span>
          );
        },
      },
      {
        Header: "Title",
        accessor: (value) => {
          return (
            <span>
              <WordWrapEllipse MaxWidth={"300px"} Text={value?.title} />
            </span>
          );
        },
      },
      {
        Header: "Edition",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.edition}`}</p>
            </div>
          );
        },
      },
      {
        Header: "Book Category",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.bookCategory}`}</p>
            </div>
          );
        },
      },
    ];

    // Conditionally add "Print Status", "Edit", and "Delete" columns
    if (permissions?.includes("EDIT BOOK")) {
      // "Print Status" column
      columns.push({
        Header: "Print Status",
        accessor: (value) => {
          return (
            <div>
              {!(loading && bookId === value.bookID) && (
                <FormControlLabel
                  control={
                    <Switch
                      checked={value?.outOfPrint}
                      onChange={(e, val) =>
                        outOfPrintHandler(val, value.bookID)
                      }
                    />
                  }
                  label={`${
                    value?.outOfPrint ? "Out of Print" : "Mark out of print"
                  }`}
                />
              )}
              {loading && bookId === value.bookID && (
                <CircularProgress size={"1.5rem"} />
              )}
            </div>
          );
        },
      });

      // "Edit" column
      columns.push({
        Header: "Edit",
        accessor: (value) => {
          return (
            <div
              style={{ width: "3rem" }}
              onClick={() => editBookHandler(value.bookID)}
              className="cursor-pointer"
            >
              {CENGAGE_SAMS_SVGS.editIconSvg}
            </div>
          );
        },
      });

      // "Delete" column
    }

    if (permissions?.includes("DELETE BOOK")) {
      columns.push({
        Header: "Delete",
        accessor: (value) => {
          return (
            <div
              style={{ width: "3rem" }}
              onClick={() => deleteClickHandler(value.bookID)}
              className="cursor-pointer"
            >
              {/* <IconButton >
              <Delete sx={{ color: "red" }} />
            </IconButton> */}
              {CENGAGE_SAMS_SVGS?.deleteIconSvg}
            </div>
          );
        },
      });
    }

    return columns;
  }, [
    permissions,
    loading,
    bookId,
    printStatus,
    outOfPrintHandler,
    deleteClickHandler,
    editBookHandler,
  ]);

  const downloadBook = async () => {
    try {
      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: DOWNLOAD_BOOKS,
        ISRETURNABLE: false,
        IsBlob: true,
        IsFullReturn: true,
      });

      let fileName = "browsebook.xlsx"; // Default file name

      const contentDisposition = response.headers?.get("Content-Disposition");

      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
        if (fileNameMatch && fileNameMatch[1]) {
          fileName = fileNameMatch[1];
        }
      }

      const blob = new Blob([response?.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      // Create a download link
      const urlObject = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObject;
      link.download = fileName;

      // Append the link to the document and trigger the download
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(urlObject);

      return { res: "File downloaded successfully" };
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!loading) {
      setBookId(null);
    }
  }, [loading]);

  return (
    <>
      <div className="">
        <div>
          <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
            Browse Books
          </h1>
        </div>

        <div className="block md:flex justify-between">
          <div className="flex gap-0">
            {" "}
            <SearchBar
              placeholder="Search Books..."
              searchValue={searchValue}
              setSearchValue={(value) => {
                setParams((pre) => {
                  return {
                    ...pre,
                    searchText: value?.trim(),
                    criteria: criteria,
                  };
                });
                setSearchValue(value);
              }}
            />
            <SearchableDropdown
              placeholdervalue={"Select Book Type"}
              onchange={(e) => {
                searchCriteria(e.target.value);
                // setParams((pre) => {
                //   return { ...pre, criteria: e.target.value };
                // });
              }}
              optionvalue={BrowseBooksOptionsearchselect?.[1]?.options}
              showSearchIcon={false}
              FieldWidth={"100px"}
            />
          </div>
          <div className=" hidden lg:block">
            <div className=" flex justify-end gap-2 ">
              {/* <button className="normalbuttondesing h-[38px]">Search</button> */}
              <button
                className="normalbuttondesing h-[38px]"
                onClick={downloadBook}
              >
                Download
              </button>
            </div>
          </div>
        </div>
        <div className="flex lg:hidden  justify-end gap-2 ">
          <button className="normalbuttondesing h-[38px]">Download</button>
        </div>
        <div
          className="mt-[1%] overflow-auto"
          style={{ height: "calc(100vh - 290px)" }}
        >
          <TableLayout
            columns={BroseBooksUserColumn}
            data={data ?? []}
            loading={loading}
          />
        </div>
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
    </>
  );
};

export default BrowseBooks;
