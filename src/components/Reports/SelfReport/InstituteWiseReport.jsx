import React, { useCallback, useEffect, useMemo, useState } from "react";
import SimpleHeading from "../../Common/Controls/Headings/SimpleHeading";
import ReportsAccordion from "../../Common/ReportsAccordion";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import FormControl from "../../Common/Controls/FormControl";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  getInstituteTypeAccordingToCity,
  getReportsCitiesAccordingToState,
  getReportsStateData,
  getUnivAndInstAccordignToTypeandCIty,
} from "../../../utils/Store/Reports/Reportsslice";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import Button from "../../Common/Buttons/Default";
import {
  INSTITUTE_WISE_REPORTS_DOWNLOAD,
  INSTITUTE_WISE_REPORTS_TABLE,
} from "../../../utils/Services/apiroutes";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../../utils/Services/apifunction";
import { toast } from "react-toastify";
import WordWrapEllipse from "../../Common/WordWrapEllipse";
import TableLayout from "../../Common/TableLayout";
import CustomPagination from "../../Common/CustomPagination";
import SearchBar from "../../Common/SearchBar";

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

const InstituteWiseReport = () => {
  const [options, setOptions] = useState({
    state: [],
    city: [],
    institutetype: [],
    institute: [],
  });
  const [formdata, setformdata] = useState({
    startDate: moment().subtract(15, "days").format("YYYY-MM-DD"),
    endDate: moment().format("YYYY-MM-DD"),
    searchText: "",
    firstload: false,
  });
  const [loading, setisloading] = useState(false);
  const [generatedData, setGeneratedData] = useState();
  const dispatch = useDispatch();
  const {
    StateData,
    CityInStateData,
    instituteInCityData,
    univAndInstInCityData,
  } = useSelector((state) => state.reports);

  // Corrected function
  const handleSelectChange = (e, name) => {
    const selectedItems = Array.from(e.target.selectedOptions, (option) =>
      JSON.parse(option.value)
    );

    if (name === "state") {
      dispatch(
        getReportsCitiesAccordingToState(
          selectedItems?.map((item) => item?.stateID)?.join(",")
        )
      );
    } else if (name === "city") {
      dispatch(
        getInstituteTypeAccordingToCity(
          selectedItems?.map((item) => item?.cityName)?.join(",")
        )
      );
    } else if (name === "institutetype") {
      dispatch(
        getUnivAndInstAccordignToTypeandCIty({
          City: options.city.map((item) => item?.cityName)?.join(","),
          InstType: selectedItems?.map((item) => item?.kcid)?.join(","),
        })
      );
    }

    setOptions((prev) => ({
      ...prev,
      [name]: selectedItems,
    }));
  };

  const InstituteWiseReportGeneratedColumn = useMemo(
    () => [
      {
        Header: "Sales Rep",
        MinWidth: "100px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {/* {`${value?.title}`}{" "} */}
                    <WordWrapEllipse MaxWidth={"200px"} Text={value?.srName} />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Last Follow Up Date",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.lastFollowUpDate}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Institute",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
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
        Header: "Contact",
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
                      Text={value?.contactName}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Contact Number",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.contactPhNumber}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },

      {
        Header: "Contact Email",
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
                      Text={value?.contactEmail}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Course",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.courseName}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Sampled Title",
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
                      Text={value?.sampledTitleName}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Sampled Title ISBN",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.sampledTitleIsbn}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Sampled Title Author",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.sampledTitleAuthor}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Sampled Title Edition",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.sampledTitleEdition}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Used Title",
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
                      Text={value?.inUseTitleName}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Used Title Author",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.inUseTitleAuthor}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Used Title Publisher",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse
                      MaxWidth={"300px"}
                      Text={value?.inUseTitlePublisher}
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
        UrlPath: INSTITUTE_WISE_REPORTS_DOWNLOAD,
        ISRETURNABLE: false,
        IsBlob: true,
        Type: "body",
        IsFullReturn: true,
        Data: {
          startDate: data?.formData?.startDate,
          endDate: data?.formData?.endDate,
          fileType,
          instInput: options?.institute?.map((item) => item?.instId),
        },
      });
      let fileName = `institutewise.${fileExtension}`; // Default file name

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

  const validationSchema = Yup.object().shape({
    formData: Yup.object().shape({
      startDate: Yup.string().required("Start date is required"),
      endDate: Yup.string().required("End date is required"),
    }),
  });

  const handleSubmit = async ({
    values,
    startIndex = 0,
    notSelected = false,
  }) => {
    try {
      setisloading(true);
      const response = await COMMON_API_POST_FUNCTION({
        UrlPath: INSTITUTE_WISE_REPORTS_TABLE,
        ISRETURNABLE: false,
        // IsBlob: true,
        Type: "body",
        Data: {
          startDate: values?.formData?.startDate ?? formdata?.startDate,
          endDate: values?.formData?.endDate ?? formdata?.endDate,
          instInput: options?.institute?.map((item) => item?.instId),
          sortDirection: "asc",
          startIndex: startIndex,
          endIndex: 10,
          searchText: formdata?.searchText ?? " ",
          sortColumnIndex: 1,
          notSelected: notSelected,
        },
      });
      if (values?.formData?.startDate) {
        setformdata((prev) => ({
          ...prev,
          startDate: values?.formData?.startDate,
          endDate: values?.formData?.endDate,
        }));
      }

      if (response?.res) {
        // toast.success(response?.res?.message);
        setisloading(false);
        setGeneratedData(response?.res);
      }
    } catch (err) {
      setisloading(false);
      console.error(err);
    }
  };

  useEffect(() => {
    if (!formdata?.firstload) {
      setformdata((prev) => ({
        ...prev,
        firstload: true,
      }));
      handleSubmit({ notSelected: true });
      return;
    }

    const delaysearcfun = setTimeout(async () => {
      handleSubmit({ notSelected: true });
    }, 1000);
    return () => clearTimeout(delaysearcfun);
  }, [formdata?.searchText]);
  useEffect(() => {
    dispatch(getReportsStateData());
  }, []);

  return (
    <div>
      <SimpleHeading title="Institute Wise" />
      <ReportsAccordion>
        <Formik
          initialValues={{
            formData: {
              startDate: moment().subtract(15, "days").format("YYYY-MM-DD"),
              endDate: moment().format("YYYY-MM-DD"),
            },
          }}
          validationSchema={validationSchema}
          onSubmit={(values) =>
            handleSubmit({ values: values, notSelected: false })
          }
        >
          {({ handleChange, values }) => (
            <Form className="form_default">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                <div>
                  <label className="block text-gray-600 mb-2">
                    Select States*
                  </label>
                  <select
                    multiple
                    className="w-full h-40 border-gray-300 rounded-md focus:border-[#292F7C] focus:ring focus:ring-[#3942B0] focus:ring-opacity-50 overflow-auto"
                    onChange={(e) => handleSelectChange(e, "state")}
                    style={{
                      padding: "0px",
                    }}
                  >
                    {StateData?.map((item, index) => (
                      <option
                        key={index}
                        className="p-2 cursor-pointer hover:bg-[#A3A1A4]"
                        value={JSON.stringify(item)}
                      >
                        {item?.state}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-600 mb-2">
                    Select Cities*
                  </label>
                  <select
                    multiple
                    className="w-full h-40 border-gray-300 rounded-md focus:border-[#292F7C] focus:ring focus:ring-[#3942B0] focus:ring-opacity-50 overflow-auto"
                    onChange={(e) => handleSelectChange(e, "city")}
                    style={{
                      padding: "0px",
                    }}
                  >
                    {CityInStateData?.map((item, index) => (
                      <option
                        key={index}
                        className="p-2 cursor-pointer"
                        value={JSON.stringify(item)}
                      >
                        {item?.cityName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-600 mb-2">
                    Select Types of Institutes*
                  </label>
                  <select
                    multiple
                    className="w-full h-40 border-gray-300 rounded-md focus:border-[#292F7C] focus:ring focus:ring-[#3942B0] focus:ring-opacity-50 overflow-auto"
                    onChange={(e) => handleSelectChange(e, "institutetype")}
                    style={{
                      padding: "0px",
                    }}
                  >
                    {instituteInCityData?.map((item, index) => (
                      <option
                        key={index}
                        className="p-2 cursor-pointer"
                        value={JSON.stringify(item)}
                      >
                        {item?.code}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-600 mb-2">
                    Select Institute*
                  </label>
                  <select
                    multiple
                    className="w-full h-40 border-gray-300 rounded-md focus:border-[#292F7C] focus:ring focus:ring-[#3942B0] focus:ring-opacity-50 overflow-auto"
                    onChange={(e) => handleSelectChange(e, "institute")}
                    style={{
                      padding: "0px",
                    }}
                  >
                    {univAndInstInCityData?.map((item, index) => (
                      <option
                        key={index}
                        className="p-2 cursor-pointer"
                        value={JSON.stringify(item)}
                      >
                        {item?.instName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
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
                <div className="flex justify-end items-center mt-[1.25rem] gap-4 mt-2">
                  <Button
                    type="submit"
                    text="Generate Report"
                    ClassName={"h-[40px]"}
                  />
                  {options?.institute?.length > 0 && (
                    <div className="flex gap-2">
                      <div
                        className="flex gap-2 "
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
                  )}
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </ReportsAccordion>
      {generatedData?.object && generatedData?.object !== "NULL" && (
        <div className="mt-[1%] overflow-auto">
          <div className="py-[0.5rem]">
            <SearchBar
              placeholder="Search Institute Wise Report..."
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
            columns={InstituteWiseReportGeneratedColumn}
            data={generatedData?.object ?? []}
            loading={loading}
          />
          {generatedData?.metadata?.totalAmountOfPages > 1 && (
            <CustomPagination
              count={generatedData?.metadata?.totalAmountOfPages}
              setCurrentPage={(page) => {
                handleSubmit({ startIndex: page, notSelected: true });
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default InstituteWiseReport;
