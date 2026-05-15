import React, { useCallback, useEffect, useMemo, useState } from "react";
import ReportsAccordion from "../../Common/ReportsAccordion";
import SimpleHeading from "../../Common/Controls/Headings/SimpleHeading";
import Button from "../../Common/Buttons/Default";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormControl from "../../Common/Controls/FormControl";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../../utils/Services/apifunction";
import {
  GET_JUNIORS,
  GET_SELF_INVENTORY,
  GET_SELF_PLANNED_VS_ACTUAL,
  GET_SELF_PLANNED_VS_ACTUAL_TABLE_DATA,
  SUBORDINATED_PLANNED_VS_ACTUAL,
  SUBORDINATED_PLANNED_VS_ACTUAL_TABLE_DATA,
} from "../../../utils/Services/apiroutes";
import { toast } from "react-toastify";
import moment from "moment";
import TableLayout from "../../Common/TableLayout";
import WordWrapEllipse from "../../Common/WordWrapEllipse";
import CustomPagination from "../../Common/CustomPagination";
import SearchBar from "../../Common/SearchBar";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getSalesRep } from "../../../utils/Store/Reports/Reportsslice";

// SVG Icon Component
const SvgIcon = () => (
  <div className="cursor-pointer addition_button w-[30px] h-[30px] rounded-[4px] flex items-center justify-center svgParent">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 50 50"
      className="hover:fill-white"
    >
      <path
        className="svgchild"
        d="M 28.875 0 C 28.855469 0.0078125 28.832031 0.0195313 28.8125 0.03125 L 0.8125 5.34375 C 0.335938 5.433594 -0.0078125 5.855469 0 6.34375 L 0 43.65625 C -0.0078125 44.144531 0.335938 44.566406 0.8125 44.65625 L 28.8125 49.96875 C 29.101563 50.023438 29.402344 49.949219 29.632813 49.761719 C 29.859375 49.574219 29.996094 49.296875 30 49 L 30 44 L 47 44 C 48.09375 44 49 43.09375 49 42 L 49 8 C 49 6.90625 48.09375 6 47 6 L 30 6 L 30 1 C 30.003906 0.710938 29.878906 0.4375 29.664063 0.246094 C 29.449219 0.0546875 29.160156 -0.0351563 28.875 0 Z M 28 2.1875 L 28 6.53125 C 27.867188 6.808594 27.867188 7.128906 28 7.40625 L 28 42.8125 C 27.972656 42.945313 27.972656 43.085938 28 43.21875 L 28 47.8125 L 2 42.84375 L 2 7.15625 Z M 30 8 L 47 8 L 47 42 L 30 42 L 30 37 L 34 37 L 34 35 L 30 35 L 30 29 L 34 29 L 34 27 L 30 27 L 30 22 L 34 22 L 34 20 L 30 20 L 30 15 L 34 15 L 34 13 L 30 13 Z M 36 13 L 36 15 L 44 15 L 44 13 Z M 6.6875 15.6875 L 12.15625 25.03125 L 6.1875 34.375 L 11.1875 34.375 L 14.4375 28.34375 C 14.664063 27.761719 14.8125 27.316406 14.875 27.03125 L 14.90625 27.03125 C 15.035156 27.640625 15.160156 28.054688 15.28125 28.28125 L 18.53125 34.375 L 23.5 34.375 L 17.75 24.9375 L 23.34375 15.6875 L 18.65625 15.6875 L 15.6875 21.21875 C 15.402344 21.941406 15.199219 22.511719 15.09375 22.875 L 15.0625 22.875 C 14.898438 22.265625 14.710938 21.722656 14.5 21.28125 L 11.8125 15.6875 Z M 36 20 L 36 22 L 44 22 L 44 20 Z M 36 27 L 36 29 L 44 29 L 44 27 Z M 36 35 L 36 37 L 44 37 L 44 35 Z"
      />
    </svg>
  </div>
);

const PlannedVsActual = () => {
  const [generatedData, setgeneratedData] = useState();
  const [formdata, setformdata] = useState({
    startDate: moment().subtract(15, "days").format("YYYY-MM-DD"),
    endDate: moment().format("YYYY-MM-DD"),
    searchText: "",
  });
  const [isfirstload, setisfirstload] = useState(false);
  const [loading, setisloadign] = useState(false);
  const [selectedOptions, setSelectedOption] = useState();
  const [salesRepData, setSalesRepData] = useState([]);
  const dispatch = useDispatch();
  const params = useParams();
  const isSubOrdinates =
    params["*"] === "reports/subordinates/plannedvsactualcoverage";
  const downloadBook = async (values, data) => {
    if (!data?.formData?.startDate && !data?.formData?.endDate) {
      toast.error("Please Select StartDate and End Date");
    }
    try {
      const fileType = values;

      // Determine the appropriate URL path and file type
      const fileExtension = fileType === "excel" ? "xlsx" : "pdf";
      const responseType =
        fileType === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";

      const response = await COMMON_API_POST_FUNCTION({
        UrlPath: isSubOrdinates
          ? SUBORDINATED_PLANNED_VS_ACTUAL
          : GET_SELF_PLANNED_VS_ACTUAL,
        ISRETURNABLE: false,
        IsBlob: true,
        Type: "body",
        IsFullReturn: true,
        Data: {
          startDate: data?.formData?.startDate,
          endDate: data?.formData?.endDate,
          fileType,
          ...(isSubOrdinates && {
            listOfUserIds: selectedOptions?.salesRep?.map(
              (item) => item?.userID
            ),
          }),
        },
      });

      let fileName = `plannedvsactual.${fileExtension}`;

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

  const PlannedVsActualGeneratedColumn = useMemo(
    () => [
      {
        Header: "Institute",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {/* {`${value?.title}`}{" "} */}
                    <WordWrapEllipse
                      MaxWidth={"200px"}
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
        Header: "Planned Dates",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.plannedDates}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Call Creation Dates",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.actualCallDates}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "No. of Calls Made",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.noOfCalls}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
    ],
    []
  );
  const SubOrdinatesPlannedVsActualGeneratedColumn = useMemo(
    () => [
      {
        Header: "Sales Rep",
        MinWidth: "150px",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"200px"} Text={value} />
            </span>
          </div>
        ),
        accessor: "srName", // 'srName' is expected to be a string or a primitive
      },
      {
        Header: "Institute",
        MinWidth: "200px",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"300px"} Text={value} />
            </span>
          </div>
        ),
        accessor: "instName", // 'instName' is expected to be a string or a primitive
      },
      {
        Header: "Planned Dates",
        MinWidth: "200px",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"300px"} Text={value} />
            </span>
          </div>
        ),
        accessor: "plannedDates", // 'plannedDates' is expected to be a string or a primitive
      },
      {
        Header: "Call Creation Dates",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"300px"} Text={value} />
            </span>
          </div>
        ),
        accessor: "actualCallDates", // 'actualCallDates' is expected to be a string or a primitive
      },
      {
        Header: "No. of Calls Made",
        MinWidth: "150px",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"300px"} Text={value} />
            </span>
          </div>
        ),
        accessor: "noOfCalls", // 'noOfCalls' is expected to be a string or a primitive
      },
    ],
    [generatedData]
  );

  const validationSchema = Yup.object().shape({
    formData: Yup.object().shape({
      startDate: Yup.string().required("Required"),
      endDate: Yup.string().required("Required"),
    }),
  });

  const handleSelectChange = (e, name) => {
    const selectedItems = Array.from(e.target.selectedOptions, (option) =>
      JSON.parse(option.value)
    );

    setSelectedOption((prev) => ({
      ...prev,
      [name]: selectedItems,
    }));
  };

  const handleSubmit = async ({ values, startIndex = 0 }) => {
    try {
      setisloadign(true);
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: isSubOrdinates
          ? SUBORDINATED_PLANNED_VS_ACTUAL_TABLE_DATA
          : GET_SELF_PLANNED_VS_ACTUAL_TABLE_DATA,
        Type: "body",
        Data: {
          startDate: values?.formData?.startDate ?? formdata?.startDate,
          endDate: values?.formData?.endDate ?? formdata?.endDate,
          sortDirection: "asc",
          endIndex: 10,
          startIndex: startIndex,
          searchText: formdata?.searchText ?? "",
          sortIndex: 0,
          sortDirection: "asc",
          ...(isSubOrdinates && {
            listOfUserIds: selectedOptions?.salesRep?.map(
              (item) => item?.userID
            ),
            sortColumnIndex: 2,
          }),
        },
      });

      if (values?.formData?.startDate) {
        setformdata((prev) => ({
          ...prev,
          startDate: values?.formData?.startDate,
          endDate: values?.formData?.endDate,
        }));
      }

      if (result?.res) {
        setisloadign(false);
        // toast.success(result?.res?.message);
        setgeneratedData(result?.res ?? []);
      }
    } catch (err) {
      setisloadign(false);
      console.error(err);
    }
  };

  useEffect(() => {
    params["*"] === "reports/subordinates/plannedvsactualcoverage" &&
      (async () => {
        const result = await COMMON_API_GET_FUNCTION({
          UrlPath: GET_JUNIORS,
          ISRETURNABLE: false,
        });
        setSalesRepData(result?.object);
      })();
  }, []);

  useEffect(() => {
    dispatch(getSalesRep());
  }, []);

  useEffect(() => {
    if (!isfirstload) {
      setisfirstload(true);
      handleSubmit({ values: {} });
      return;
    }
    const delaysearcfun = setTimeout(async () => {
      handleSubmit({ values: {} });
    }, 1000);
    return () => clearTimeout(delaysearcfun);
  }, [formdata?.searchText]);

  return (
    <div>
      <SimpleHeading title="Planned vs Actual Coverage" />

      <ReportsAccordion>
        <div>
          <Formik
            initialValues={{
              formData: {
                startDate: moment().subtract(15, "days").format("YYYY-MM-DD"),
                endDate: moment().format("YYYY-MM-DD"),
              },
            }}
            validationSchema={validationSchema}
            onSubmit={(values) =>
              handleSubmit({ values: values, notSelected: true })
            }
          >
            {({ values }) => (
              <Form className="form_default">
                <div
                  className={`grid md:grid-cols-${
                    params["*"] ===
                    "reports/subordinates/plannedvsactualcoverage"
                      ? 4
                      : 3
                  } gap-[1rem] mt-2 mb-[1rem]`}
                >
                  {params["*"] ===
                    "reports/subordinates/plannedvsactualcoverage" && (
                    <div>
                      {" "}
                      <div>
                        <label className="block text-gray-600 mb-2">
                          Select Sales Rep*
                        </label>
                        <select
                          multiple
                          className="w-full h-40 border-gray-300 rounded-md focus:border-[#292F7C] focus:ring focus:ring-[#3942B0] focus:ring-opacity-50"
                          onChange={(e) => handleSelectChange(e, "salesRep")}
                          style={{
                            padding: "0px",
                          }}
                        >
                          {salesRepData?.map((item, index) => (
                            <option
                              key={index}
                              className="p-2 cursor-pointer"
                              value={JSON.stringify(item)}
                            >
                              {`${item?.firstName} ${item?.lastName}`}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                  <FormControl
                    control="InputLabel"
                    label="Start Date"
                    name="formData.startDate"
                    type="date"
                    onChangeVal={(e) => {}}
                    isrequired
                  />
                  <FormControl
                    control="InputLabel"
                    label="End Date"
                    name="formData.endDate"
                    type="date"
                    isrequired
                  />
                  <div
                    className={`flex justify-between ${
                      params["*"] !==
                        "reports/subordinates/plannedvsactualcoverage" &&
                      "*:items-center"
                    } mt-[1.25rem] gap-4 mt-2`}
                  >
                    <Button
                      type="submit"
                      text="Generate Report"
                      ClassName={"h-[40px]"}
                    />
                    <div className="flex gap-2">
                      {" "}
                      <div
                        className=" "
                        onClick={() => {
                          downloadBook("excel", values);
                        }}
                      >
                        <SvgIcon />
                      </div>
                      <div
                        className="cursor-pointer addition_button w-[30px] h-[30px] rounded-[4px] flex items-center justify-center svgParent"
                        onClick={() => {
                          downloadBook("pdf", values);
                        }}
                      >
                        <PictureAsPdfIcon className="svgchild" />
                      </div>
                    </div>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
        {/* {generatedData?.length > 0 && ( //TitleWiseSamplingGeneratedColumn
          <div className="mt-[1%] overflow-y-auto max-h-[400px]">
            <TableLayout
              columns={PlannedVsActualGeneratedColumn}
              data={generatedData ?? []}
              // loading={loading}
            />
          </div>
        )} */}
      </ReportsAccordion>
      {generatedData?.object && generatedData?.object !== "NULL" && (
        <div className="mt-[1%] overflow-auto">
          <div className="py-[0.5rem] flex">
            <SearchBar
              placeholder="Search Planned Vs Actual Report..."
              searchValue={formdata?.searchText}
              setSearchValue={(value) => {
                setformdata((prev) => ({
                  ...prev,
                  searchText: value?.trim(),
                }));
              }}
            />
          </div>

          <TableLayout
            columns={
              isSubOrdinates
                ? SubOrdinatesPlannedVsActualGeneratedColumn
                : PlannedVsActualGeneratedColumn
            }
            data={generatedData?.object ?? []}
            loading={loading}
          />
          {generatedData?.metadata?.totalAmountOfPages > 1 && (
            <CustomPagination
              count={generatedData?.metadata?.totalAmountOfPages}
              setCurrentPage={(page) => {
                // setParams((pre) => {
                //   return { ...pre, pageNo: page };
                // });
                handleSubmit({ startIndex: page, notSelected: true });
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default PlannedVsActual;
