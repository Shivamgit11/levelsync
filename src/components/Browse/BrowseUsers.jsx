import React, { useEffect, useMemo, useState } from "react";
import { BrowseBooksOptionsearchselect } from "./HelpersBrowse";
import FormElement from "../Common/Formelement";
import TableLayout from "../Common/TableLayout";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  ACTIVATE_USER,
  BROWSE_BOOKS,
  DELETENTRYOFTYPE_USER,
  DEL_DIRECT_SALES_REP,
  DIRECT_SALES_REP,
  GET_PERTICULAR_USER,
} from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import { Formik, Form } from "formik";
import FormControl from "../Common/Controls/FormControl";
import {
  CircularProgress,
  FormControlLabel,
  IconButton,
  Switch,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../Common/Loader";
import { useDispatch } from "react-redux";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import DeleteModal from "../Common/Modals/DeleteModal/DeleteModal";
import { DELETENTRYOFTYPE } from "../../utils/Services/apiroutes";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
  COMMON_API_PUT_FUNCTION,
} from "../../utils/Services/apifunction";
import SearchBar from "../Common/SearchBar";
import ActionAddUser from "../../pages/AddUser";

const BrowseUsers = () => {
  const param = useParams();
  const navTo = useNavigate();
  const dispatch = useDispatch();
  const isActiveUser = param["*"] === "browse/activate-user";
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      isActiveUser ? DEL_DIRECT_SALES_REP : DIRECT_SALES_REP,
      {
        title: "",
        pageNo: "",
        searchText: "",
        rowSize: 12,
      },
      "get"
    );

  function editBookHandler(bookId) {
    navTo("/browse/editbook", {
      state: {
        id: bookId,
      },
    });
  }
  function deleteClickHandler(id) {
    dispatch(setIsOpen(true));
    dispatch(setModalBody());

    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        <DeleteModal
          setReload={() => setParams({ ...params })}
          url={DELETENTRYOFTYPE_USER}
          params={{ id: id?.userID, type: "user" }}
        />
      )
    );
    dispatch(
      setModalData({
        size: 600,
        data: id,
        header: "Confirmation",
      })
    );
  }

  function editViewHandler(id, userId) {
    dispatch(setIsOpen(true));
    dispatch(setModalBody());

    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        <ActionAddUser
          setReload={() => setParams({ ...params })}
          Data={id}
          ParentId={userId}
          url={DELETENTRYOFTYPE_USER}
          HandleSave={() => {
            setParams((pre) => ({
              ...pre,
              searchText: "",
            }));
          }}
          params={{ id: id?.userID, type: "user" }}
          IsNew={false}
        />
      )
    );
    dispatch(
      setModalData({
        size: 1000,
        data: id,
        header: `Edit User`,
      })
    );
  }

  const activateUser = async (value) => {
    try {
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: `${ACTIVATE_USER}?userId=${value.userID}`,
      });
      if (result) {
        toast.success(result?.res?.message);
        setParams((pre) => ({
          ...pre,
          searchText: "",
        }));
      }
    } catch (err) {}
  };

  const getPerticularUser = async (value) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: `${GET_PERTICULAR_USER}?userId=${value.userID}`,
        ISRETURNABLE: false,
      });
      editViewHandler(result?.object, value.userID);
    } catch (err) {}
  };

  const BroseBooksUserColumn = useMemo(() => {
    const columns = [
      {
        Header: "FirstName",
        accessor: (value) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              {`${value?.firstName}`}
            </span>
          </div>
        ),
      },
      {
        Header: "LastName",
        accessor: (value) => (
          <span className="emailLowerCase">{value?.lastName}</span>
        ),
      },
      {
        Header: "Designation",
        accessor: (value) => <span>{value?.designation}</span>,
      },
      {
        Header: "Email Id",
        accessor: (value) => (
          <div>
            <p>{` ${value.emailID}`}</p>
          </div>
        ),
      },
      {
        Header: "Contact",
        accessor: (value) => (
          <div>
            <p>{` ${value.contNum}`}</p>
          </div>
        ),
      },
      {
        Header: "User Category",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <p>{` ${value.userCategoryType ?? ""}`}</p>
          </div>
        ),
      },
    ];

    if (!isActiveUser) {
      columns.push(
        {
          Header: "Edit",
          accessor: (value) => (
            <div
              style={{ width: "3rem" }}
              onClick={() => getPerticularUser(value)}
              className="cursor-pointer"
            >
              {CENGAGE_SAMS_SVGS.editIconSvg}
            </div>
          ),
        },
        {
          Header: "Delete",
          accessor: (value) => (
            <div
              style={{ width: "3rem" }}
              onClick={() => deleteClickHandler(value)}
              className="cursor-pointer"
            >
              {CENGAGE_SAMS_SVGS.deleteIconSvg}
            </div>
          ),
        }
      );
    } else {
      columns.push({
        Header: "Activate",
        accessor: (value) => (
          <div
            style={{ width: "3rem" }}
            className="cursor-pointer"
            onClick={() => activateUser(value)}
          >
            {CENGAGE_SAMS_SVGS.activateIconSvg}
          </div>
        ),
      });
    }

    return columns;
  }, [isActiveUser]);

  return (
    <>
      {/* <Loader loading={loading}></Loader> */}
      <div className="">
        <div>
          <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
            {isActiveUser ? "Deactivated User" : "Browse Users"}
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-[1rem] mb-[1.25rem]">
          <div>
            <Formik>
              {(formik) => {
                return (
                  <Form
                    onSubmit={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {/* <FormControl
                      control="Search"
                      placeholder="Search Keyword"
                      setSearchVal={setParams}
                      searchVal={params?.search}
                    /> */}
                    <div className="flex gap-0">
                      <SearchBar
                        placeholder="Search Users..."
                        searchValue={params?.searchText}
                        setSearchValue={(value) => {
                          setParams((pre) => {
                            return {
                              ...pre,
                              searchText: value?.trim(),
                            };
                          });
                        }}
                      />
                    </div>
                  </Form>
                );
              }}
            </Formik>
          </div>
          <div className=" hidden lg:block">
            <label className="inputlabeldesing invisible">&bbsl;</label>
          </div>
        </div>
        <div
          className="mt-[1%] overflow-auto"
          style={{ height: "calc(100vh - 280px)" }}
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

export default BrowseUsers;
