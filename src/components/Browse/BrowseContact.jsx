import React, { useMemo, useState } from "react";
import { BrowseContactsOptionsearchselect } from "./HelpersBrowse";
import FormElement from "../Common/Formelement";
import TableLayout from "../Common/TableLayout";
import {
  GET_BROWSE_CONTACTS,
  RESEND_CONTACT,
} from "../../utils/Services/apiroutes";
import useSearch from "../../utils/CustomHooks/useSearch";
import SearchBar from "../Common/SearchBar";
import CustomPagination from "../Common/CustomPagination";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import { useDispatch, useSelector } from "react-redux";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import ActionContact from "../Action/ActionContact";
import { COMMON_API_POST_FUNCTION } from "../../utils/Services/apifunction";
import { toast } from "react-toastify";

const BrowseContact = () => {
  const [formdetails, setformdetails] = useState();
  const [resetloading, setresetloading] = useState({});
  const [searchValue, setSearchValue] = useState();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      GET_BROWSE_CONTACTS,
      {
        rowSize: 12,
        pageNo: 0,
      },
      "get"
    );
  const { permissions } = useSelector((state) => state?.auth);
  const dispatch = useDispatch();
  const BroseContactsUserColumn = useMemo(() => {
    const columns = [
      {
        Header: "Name",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <WordWrapEllipse MaxWidth={"200px"} Text={value?.profName} />
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Mobile",
        accessor: (Value) => {
          return <span className="emailLowerCase">{Value?.profMobile}</span>;
        },
      },
      {
        Header: "E-Mail",
        accessor: (value) => {
          return <>{<span>{value?.profEmail}</span>}</>;
        },
      },
      {
        Header: "Institute",
        accessor: (value) => {
          return (
            <div>
              {/* <p>{` ${value.instName}`}</p> */}
              <WordWrapEllipse MaxWidth={"200px"} Text={value?.instName} />
            </div>
          );
        },
      },
      {
        Header: "University",
        accessor: (value) => {
          return (
            <div>
              <p>
                {/* {` ${value?.univName ? value?.univName : ""}`}{" "} */}
                <WordWrapEllipse MaxWidth={"200px"} Text={value?.univName} />
              </p>
            </div>
          );
        },
      }, //
      {
        Header: "Approved",
        accessor: (value) => {
          return (
            <div>
              <p>{` ${value.isApproved}`}</p>
            </div>
          );
        },
      },
      {
        Header: "Action",
        accessor: (value) => {
          return (
            <div className="w-[20px]">
              {value.isApproved === "Y" ? (
                <></>
              ) : (
                <button
                  onClick={() => resetHandler(value)}
                  disabled={resetloading?.[value?.profId]}
                  className={`btn cursor-pointer justify-between px-4 py-2 rounded-md transition-all 
        dark:bg-[#000000] border-slate-200 dark:border-slate-700 
        hover:border-slate-300 dark:hover:border-slate-600 
        dark:text-slate-300  dark:hover:text-slate-200 
        ${
          resetloading?.[value?.profId]
            ? "bg-[#CDDEFF] text-black cursor-not-allowed"
            : "bg-white  text-slate-500 hover:text-[#454545] "
        }`}
                >
                  {resetloading?.[value?.profId] ? "Sending" : "Resend"}
                </button>
              )}
            </div>
          );
        },
      },
    ];

    if (permissions?.includes("EDIT CONTACT")) {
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

  const resetHandler = async (value) => {
    try {
      setresetloading({
        [value?.profId]: true,
      });
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: RESEND_CONTACT,
        Type: "body",
        Data: {
          profId: value?.profId,
          profEmail: value?.profEmail,
          professorName: value?.profName,
        },
      });
      toast.success(result?.res?.message);
      setresetloading({
        [value?.profId]: false,
      });
    } catch (err) {
      setresetloading({
        [value?.profId]: false,
      });
      toast.error(err?.message ?? "Something Went Wrong!");
    }
  };

  const editHandler = (value) => {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(
        <ActionContact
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
        header: "Edit Contact",
      })
    );
  };
  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Contacts
        </h1>
      </div>
      <div className="flex justify-between">
        <SearchBar
          placeholder="Search Contacts..."
          searchValue={searchValue}
          setSearchValue={(value) => {
            setParams((pre) => {
              return { ...pre, searchText: value?.trim() };
            });
            setSearchValue(value);
          }}
        />
      </div>
      <div className="flex lg:hidden  justify-end gap-2 ">
        <button className="normalbuttondesing h-[38px]">Search</button>
      </div>
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BroseContactsUserColumn}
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

export default BrowseContact;
