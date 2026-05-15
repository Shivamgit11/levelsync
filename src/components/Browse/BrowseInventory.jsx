import React, { useMemo, useState } from "react";
import { BrowseBooksOptionsearchselect } from "./HelpersBrowse";
import FormElement from "../Common/Formelement";
import TableLayout from "../Common/TableLayout";
import SearchBar from "../Common/SearchBar";
import SearchableDropdown from "../Common/FilterSelect";
import useSearch from "../../utils/CustomHooks/useSearch";
import { BROWSE_INVENTORY } from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import moment from "moment";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import UpdateIcon from "@mui/icons-material/Update";
import { Tooltip } from "@mui/material";
import { useSelector } from "react-redux";
import PredefinedModal from "../Common/Modals/CommonModal/CommonModal2";
import BrowseUpdateInventory from "./BrowseUpdateInventory";
const BrowseInventory = () => {
  const [searchValue, setSearchValue] = useState();
  const [criteriavalue, setCriteria] = useState("title");
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_INVENTORY,
      {
        pageNo: 0,
        rowSize: 12,
        searchText: "",
        criteria: "isbn",
      },
      "get"
    );
  const [openModal, setOpenModal] = useState({
    open: false,
  });
  const { permissions } = useSelector((state) => state?.auth);

  const BrowseInventoryUserColumn = useMemo(() => {
    const columns = [
      {
        Header: "ISBN",
        accessor: (value) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.isbn}`}</span>
          </div>
        ),
      },
      {
        Header: "Author",
        accessor: (value) => (
          <span className="emailLowerCase">{value?.author}</span>
        ),
      },
      {
        Header: "Title",
        accessor: (value) => (
          <span>
            <WordWrapEllipse MaxWidth={"200px"} Text={value?.title} />
          </span>
        ),
      },
      {
        Header: "Edition",
        accessor: (value) => (
          <div>
            <p>{` ${value.edition}`}</p>
          </div>
        ),
      },
      {
        Header: "Request Date",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <p>{moment(new Date(value?.requestDate)).format("DD-MM-YYYY")}</p>
          </div>
        ),
      },

      {
        Header: "Copy Requested",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <p>{` ${value.copiesRequested}`}</p>
          </div>
        ),
      },
    ];

    // Conditional column addition
    if (permissions?.includes("ADD SELFINVENTORY")) {
      columns.push({
        Header: " ",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <button
              className="cursor-pointer"
              disabled={Number(value?.copiesRequested) === 0}
              onClick={() => {
                setOpenModal({
                  open: true,
                  data: value,
                });
              }}
            >
              <Tooltip title="Update" placement="right">
                {CENGAGE_SAMS_SVGS.updateicons}
              </Tooltip>
            </button>
          </div>
        ),
      });
    }

    return columns;
  }, []);

  const selectoption = [
    {
      select: false,
      name: "ISBN",
      value: "isbn",
    },
    {
      select: true,
      name: "Title",
      value: "title",
    },
  ];

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Inventory
        </h1>
      </div>
      <div className="flex gap-0">
        {" "}
        <SearchBar
          placeholder="Search Inventory..."
          searchValue={searchValue}
          setSearchValue={(value) => {
            setParams((pre) => {
              return {
                ...pre,
                searchText: value?.trim(),
                criteria: criteriavalue,
              };
            });
            setSearchValue(value);
          }}
        />
        <SearchableDropdown
          placeholdervalue={"Select Inventory Type"}
          onchange={(e) => {
            setCriteria(e.target.value);
          }}
          optionvalue={selectoption}
          showSearchIcon={false}
          FieldWidth={"100px"}
        />
      </div>

      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowseInventoryUserColumn}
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
      {openModal?.open && (
        <PredefinedModal
          OPENPOPUP={openModal?.open}
          CONTENT={
            <BrowseUpdateInventory
              Data={openModal?.data}
              HandleCLose={() => {
                setOpenModal(false);
              }}
            />
          }
          MAXWIDTH={800}
          HANDLECLSOEPOPUP={() => {
            setOpenModal(false);
          }}
          HandleClosePopup={() => {
              setOpenModal(false);
            }}
        />
      )}
    </div>
  );
};

export default BrowseInventory;
