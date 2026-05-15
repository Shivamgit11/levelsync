import React, { useMemo, useState } from "react";
import TableLayout from "../Common/TableLayout";
import SearchBar from "../Common/SearchBar";
import SearchableDropdown from "../Common/FilterSelect";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  BROWSE_FULL_FILLMENT_INVENTORY,
  DOWNLOAD_FULL_FILLMENT_INVENTORY,
  DOWNLOAD_UPDATE_FULL_FILLMENT_INVENTORY,
  UPDATE_FULL_FILLMENT_INVENTORY,
} from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import { Tooltip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import PredefinedModal from "../Common/Modals/CommonModal/CommonModal2";
import BrowseUpdateInventory from "./BrowseUpdateInventory";
import Button from "../../components/Common/Buttons/Default";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction";
import { toast } from "react-toastify";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import BrowseUserInventory from "./BrowseUserInventory";

const BrowseFUllFillInventory = () => {
  const [searchValue, setSearchValue] = useState();
  const [criteriavalue, setCriteria] = useState("isbn");
  const [formdata, setformdata] = useState();
  const dispatch = useDispatch();
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_FULL_FILLMENT_INVENTORY,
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
  const [openInventoryModal, setOpenInventoryModal] = useState(false);
  const { permissions } = useSelector((state) => state?.auth);

  const BrowseInventoryUserColumn = useMemo(() => {
    const columns = [
      {
        Header: "ISBN",
        accessor: (value) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.isBn}`}</span>
          </div>
        ),
      },
      {
        Header: "Author",
        accessor: (value) => (
          <span className="emailLowerCase">
            <WordWrapEllipse MaxWidth={"200px"} Text={value?.author ?? ""} />{" "}
          </span>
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
        Header: "Book Category",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <p>{value?.bookCategory}</p>
          </div>
        ),
      },

      {
        Header: "Available",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <p>{` ${value.copyAvailable}`}</p>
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

  const ExportExcelFile = async (API) => {
    try {
      const fileType = "excel";

      // Determine the appropriate URL path and file type
      const fileExtension = fileType === "excel" ? "xlsx" : "pdf";
      const responseType =
        fileType === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";

      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: API,
        ISRETURNABLE: false,
        IsBlob: true,
        Type: "param",
        IsFullReturn: true,
      });

      let fileName = `instituteinfo.${fileExtension}`; // Default file name

      const contentDisposition = response.headers?.get("Content-Disposition");

      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
        if (fileNameMatch && fileNameMatch[1]) {
          fileName = fileNameMatch[1];
        }
      }
      const blob = new Blob([response?.data], { type: responseType });
      const urlObject = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObject;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(urlObject);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUploadFiles = async (value) => {
    try {
      const newFormData = new FormData();
      newFormData.append("multipartFile", formdata);
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: UPDATE_FULL_FILLMENT_INVENTORY,
        ContentType: "multipart/form-data",
        Type: "multipart/form-data",
        Data: { newFormData },
      });
      if (result?.res) {
        toast.success(result?.res?.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Inventory
        </h1>
      </div>
      <div className="flex gap-0 justify-between">
        {" "}
        <div className="flex gap-2">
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
        <div className="flex gap-2 relative">
          {" "}
          {permissions?.includes("FULFILLMENT") && (
            <Button
              type="submit"
              text={"Download Inventory"}
              click={() => ExportExcelFile(DOWNLOAD_FULL_FILLMENT_INVENTORY)}
            />
          )}
          {permissions?.includes("VIEW FULLFILLMENT INVENTORY") && (
            <div className="">
              <Button
                type="submit"
                text={"Update Inventory"}
                // click={() =>
                //   ExportExcelFile(DOWNLOAD_UPDATE_FULL_FILLMENT_INVENTORY)
                // }
                click={() => {
                  setOpenInventoryModal(!openInventoryModal);
                }}
              />
              {openInventoryModal && (
                <div className="absolute bg-[#ffffff] p-4 shadow-2xl w-[max-content] left-0 top-[110%] gap-4 grid border-2 border-[#CDDEFF]	">
                  {" "}
                  <div className="flex gap-6 items-center">
                    {" "}
                    <span className="text-[0.9rem] text-[#70747b]">
                      Click Here to Download Book List:
                    </span>{" "}
                    <Button
                      type="submit"
                      text={"DownLoad"}
                      click={() =>
                        ExportExcelFile(DOWNLOAD_UPDATE_FULL_FILLMENT_INVENTORY)
                      }
                    />
                  </div>
                  <div>
                    <input
                      type="file"
                      id="fileInput"
                      name="fileInput"
                      accept=".xlsx, .xls"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (!file) {
                          toast.error("No File Selected!");
                          return;
                        }
                        setformdata(file);
                      }}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      text={"Upload"}
                      click={() => handleUploadFiles()}
                    />
                    <Button
                      type="submit"
                      text={"Cancel"}
                      click={() => setOpenInventoryModal(!openInventoryModal)}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
          <div className="relative">
            <Button
              type="submit"
              text={"User Inventory"}
              click={() => {
                dispatch(setIsOpen(true));
                dispatch(setModalBody(<BrowseUserInventory />));
                dispatch(
                  setModalData({
                    size: 1500,
                    data: "value",
                    header: "User Inventory",
                  })
                );
              }}
            />
          </div>
        </div>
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

export default BrowseFUllFillInventory;
