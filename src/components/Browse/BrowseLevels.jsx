import React, { useEffect, useMemo, useState } from "react";
import { BrowseLevelOptionsearchselect } from "./HelpersBrowse";
import FormElement from "../Common/Formelement";
import TableLayout from "../Common/TableLayout";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  COMMON_API_GET_FUNCTION,
  EditLevelsApi,
} from "../../utils/Services/apifunction";
import {
  // EDIT_LEVEL1,
  // EDIT_LEVEL2,
  // EDIT_LEVEL3,
  // EDIT_LEVEL4,
  // EDIT_MAJOR,
  // EDIT_MINOR,
  BROWSE_LEVELS,
  EDIT_LEVELS,
} from "../../utils/Services/apiroutes";
import CustomPagination from "../Common/CustomPagination";
import { useParams } from "react-router-dom";
import { IconButton } from "@mui/material";
import { Cancel, Delete, DeleteForever, Edit, Save } from "@mui/icons-material";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { DELETEENTRYOFTYPELEVEL } from "../../utils/Services/apiroutes";
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import DeleteModal from "../Common/Modals/DeleteModal/DeleteModal";
import Loader from "../Common/Loader";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";

const titles = {
  level1: "Level 1",
  level2: "Level 2",
  level3: "Level 3",
  level4: "Level 4",
  major: "Major",
  minor: "Minor",
};

// const urls = {
//   level1: BROWSE_LEVEL1,
//   level2: BROWSE_LEVEL2,
//   level3: BROWSE_LEVEL3,
//   level4: BROWSE_LEVEL4,
//   major: BROWSE_MAJOR,
//   minor: BROWSE_MINOR,
// };

// const editUrls = {
//   level1: EDIT_LEVEL1,
//   level2: EDIT_LEVEL2,
//   level3: EDIT_LEVEL3,
//   level4: EDIT_LEVEL4,
//   major: EDIT_MAJOR,
//   minor: EDIT_MINOR,
// };

const BrowseLevels = () => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(BROWSE_LEVELS, null, "post");
  const [tableItemId, setTableItemId] = useState(null);
  const [formDetails, setFormDetails] = useState({});
  const dispatch = useDispatch();
  const urlParams = useParams();
  const level = urlParams["*"]?.split("/")[1];

  useEffect(() => {
    setParams({ ...params, pageNo: 0, keyItem: level });
  }, [level]);

  function editHandler(value) {
    EditLevelsApi(EDIT_LEVELS, { ...formDetails, kcID: value, keyItem: level })
      .then((res) => {
        setFormDetails({});
        setTableItemId(null);
        setParams({ ...params });
        toast.success(res?.message);
      })
      .catch((err) => {
        setLoading(false);
      });
  }
  function onchangeHandler(e) {
    setFormDetails((pre) => {
      return { ...pre, [e.target?.name]: e.target?.value };
    });
  }

  const BroseBooksUserColumn = useMemo(() => [
    {
      Header: "Code",
      accessor: (value) => {
        return (
          <>
            {
              <div>
                {!(tableItemId === value?.kcid) && (
                  <span className="fullnamedata RemoveTablePadding">{`${value?.code}`}</span>
                )}
                {tableItemId === value?.kcid && (
                  <div className="block">
                    <input
                      className="inputmaindesing"
                      name="code"
                      value={formDetails?.code}
                      onChange={onchangeHandler}
                      placeholder={"Code"}
                    />
                  </div>
                )}
              </div>
            }
          </>
        );
      },
    },
    {
      Header: "Description",
      accessor: (Value) => {
        return (
          <div>
            {!(tableItemId === Value?.kcid) && (
              <span className="fullnamedata RemoveTablePadding">{`${Value?.description}`}</span>
            )}
            {tableItemId === Value?.kcid && (
              <div className="block">
                <input
                  className="inputmaindesing"
                  name="description"
                  value={formDetails?.description}
                  onChange={onchangeHandler}
                  placeholder={"Description"}
                />
              </div>
            )}
          </div>
        );
      },
    },
    {
      Header: "Edit",
      accessor: (value) => {
        return (
          <>
            {
              <div style={{ width: "3rem" }}>
                {!(tableItemId === value?.kcid) && (
                  <div
                    style={{ width: "3rem" }}
                    onClick={() => {
                      setTableItemId(value?.kcid);
                      setFormDetails({
                        code: value.code,
                        description: value.description,
                      });
                    }}
                    className="cursor-pointer"
                  >
                    {CENGAGE_SAMS_SVGS.editIconSvg}
                  </div>
                )}
                {tableItemId === value?.kcid && (
                  <IconButton onClick={() => editHandler(value?.kcid)}>
                    <Save sx={{ color: "blue" }}></Save>
                  </IconButton>
                )}
                {tableItemId === value?.kcid && (
                  <IconButton
                    onClick={() => {
                      setTableItemId(null);
                      setFormDetails({});
                    }}
                  >
                    <Cancel sx={{ color: "blue" }}></Cancel>
                  </IconButton>
                )}
              </div>
            }
          </>
        );
      },
    },
    {
      Header: "Delete",
      accessor: (value) => {
        return (
          <div>
            <div
              style={{ width: "3rem" }}
              onClick={() => deleteClickHandler(value?.kcid)}
              className="cursor-pointer"
            >
              {/* <IconButton >
              <Delete sx={{ color: "red" }} />
            </IconButton> */}
              {CENGAGE_SAMS_SVGS?.deleteIconSvg}
            </div>
          </div>
        );
      },
    },
  ]);

  function deleteClickHandler(id) {
    dispatch(setIsOpen(true));
    dispatch(
      setModalBody(() => (
        <DeleteModal
          setReload={() => setParams({ ...params })}
          url={DELETEENTRYOFTYPELEVEL}
          params={{ id: id }}
        />
      ))
    );
  }

  const ExportExcelFile = async () => {
    try {
      const fileType = "excel";

      // Determine the appropriate URL path and file type
      const fileExtension = fileType === "excel" ? "xlsx" : "pdf";
      const responseType =
        fileType === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";

      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: `levels-excel`,
        ISRETURNABLE: false,
        IsBlob: true,
        Type: "param",
        Data: {
          keyItem: level,
        },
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
  return (
    <>
      <Loader loading={loading} />
      <div className="">
        <div>
          <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
            {titles[level]}
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-[1rem] mb-[1.25rem]">
          {BrowseLevelOptionsearchselect?.map((item) => {
            return (
              <FormElement
                key={item.name}
                label={item?.label}
                type={item?.type}
                placeholdervalue={item?.placeholder}
                Name={item.name}
                value={(params && params[item?.name]) || ""}
                onchange={(e) => {
                  setParams((pre) => {
                    return { ...pre, [e.target.name]: e.target.value };
                  });
                }}
                optionvalue={item?.options || []}
              />
            );
          })}
          <div className=" hidden lg:block">
            <label className="inputlabeldesing invisible">&bbsl;</label>
            <div className=" flex justify-end gap-2 ">
              {/* <button className="normalbuttondesing h-[38px]">Search</button> */}
              <button
                className="normalbuttondesing h-[38px]"
                onClick={() => {
                  ExportExcelFile();
                }}
              >
                Download
              </button>
            </div>
          </div>
        </div>
        <div className="flex lg:hidden  justify-end gap-2 ">
          {/* <button className="normalbuttondesing h-[38px]">Search</button> */}
          <button className="normalbuttondesing h-[38px]">Download</button>
        </div>
        <div
          className="mt-[1%] overflow-auto "
          style={{ height: "calc(100vh - 400px)" }}
        >
          <TableLayout columns={BroseBooksUserColumn} data={data ?? []} />
        </div>
      </div>
      {metaData?.totalAmountOfPages > 1 && (
        <CustomPagination
          currentPage={metaData?.currentPage}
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

export default BrowseLevels;
