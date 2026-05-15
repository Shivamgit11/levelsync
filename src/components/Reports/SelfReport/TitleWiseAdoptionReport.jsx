import React, { useCallback, useEffect, useMemo, useState } from "react";
import ReportsAccordion from "../../Common/ReportsAccordion";
import SimpleHeading from "../../Common/Controls/Headings/SimpleHeading";
import Button from "../../Common/Buttons/Default";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormControl from "../../Common/Controls/FormControl";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import {
  COUNTRY_TITLE_WISE_ADOPTION_REPORT,
  COUNTRY_TITLE_WISE_GET_DATA,
  GETSEARCH,
  SUBJECT_WISE_SEARCH_ADOPTION,
  SUBORDINATES_TITLE_WISE_ADOPTION_REPORT,
  SUBORDINATES_TITLE_WISE_ADOPTION_REPORT_TABLE_DATA,
  TITLE_WISE_ADOPTION_REPORT,
  TITLE_WISE_GET_DATA,
  TITLE_WISE_SEARCH_ADOPTION,
} from "../../../utils/Services/apiroutes";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../../utils/Services/apifunction";
import { toast } from "react-toastify";
import moment from "moment/moment";
import WordWrapEllipse from "../../Common/WordWrapEllipse";
import TableLayout from "../../Common/TableLayout";
import CustomPagination from "../../Common/CustomPagination";
import SearchBar from "../../Common/SearchBar";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getJuniors } from "../../../utils/Store/Reports/Reportsslice";

const SvgIcon = () => (
  <div className="cursor-pointer addition_button w-[30px] h-[40px] rounded-[4px] flex items-center justify-center svgParent">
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

const TItleWiseAdoptionReport = () => {
  const [selected, setSelected] = useState({
    titlesearch: true,
  });
  const [generatedData, setgeneratedData] = useState();
  const [selectedBooks, setSelectedBooks] = useState([]);
  const [options, setOptions] = useState();
  const [filteredValue, setfilterdValue] = useState({
    searchValue: "",
  });
  const [loading, setisloading] = useState(false);
  const [formdata, setformdata] = useState({
    startDate: moment().subtract(15, "days").format("YYYY-MM-DD"),
    endDate: moment().format("YYYY-MM-DD"),
    searchText: "",
  });
  const { permissions } = useSelector((state) => state?.auth);
  const { JuniorsData } = useSelector((state) => state.reports);
  const dispatch = useDispatch();
  const params = useParams();
  const isSubOrdinates =
    params["*"] === "reports/subordinates/tilewiseadoption";
  const TitleWiseAdoptionGeneratedColumn = useMemo(
    () => [
      {
        Header: "Sampling Date",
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
                      Text={value?.adoptionMonthYear}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Sales Rep",
        MinWidth: "200px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    <WordWrapEllipse MaxWidth={"300px"} Text={value?.srName} />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Title",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse MaxWidth={"300px"} Text={value?.title} />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "ISBN",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <WordWrapEllipse MaxWidth={"300px"} Text={value?.isbn} />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Adopted",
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
                      Text={value?.adoptquantity}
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
                      Text={value?.profName}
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
        UrlPath: isSubOrdinates
          ? SUBORDINATES_TITLE_WISE_ADOPTION_REPORT
          : permissions?.includes("DASHBOARD HQ")
          ? COUNTRY_TITLE_WISE_ADOPTION_REPORT
          : TITLE_WISE_ADOPTION_REPORT,
        ISRETURNABLE: false,
        IsBlob: true,
        Type: "body",
        IsFullReturn: true,
        Data: {
          startDate: data?.formData?.startDate,
          endDate: data?.formData?.endDate,
          fileType,
          [isSubOrdinates ? "bookInput" : "booksInput"]:
            selectedBooks?.length > 0
              ? selectedBooks?.map((item) => item?.bookID)
              : permissions?.includes("DASHBOARD HQ")
              ? ["ALL"]
              : [],
          ...(isSubOrdinates && {
            listOfUserIds: options?.salesRep?.map((item) => item?.userID),
          }),
        },
      });

      let fileName = `document.${fileExtension}`; // Default file name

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
      startDate: Yup.string().required("Required"),
      endDate: Yup.string().required("Required"),
    }),
  });

  const handle = (value) => {};

  const handleSelectChange = (e) => {
    const selectedItems = Array.from(e.target.selectedOptions, (option) =>
      JSON.parse(option.value)
    );

    setSelectedBooks(selectedItems);
  };

  const SearchSubjectWise = async ({
    Major = selected?.major,
    Minor = selected?.minor,
  }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: SUBJECT_WISE_SEARCH_ADOPTION,
        Type: "param",
        Data: {
          ...(Major?.id && {
            major: Major?.id,
          }),
          ...(Minor?.id && {
            minor: Minor?.id,
          }),
        },
        ISRETURNABLE: false,
      });
      setOptions((prevOptions) => ({
        ...prevOptions,
        searchValue: result?.object ?? result?.res?.object,
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectChange1 = (e, name) => {
    const selectedItems = Array.from(e.target.selectedOptions, (option) =>
      JSON.parse(option.value)
    );

    setOptions((prev) => ({
      ...prev,
      [name]: selectedItems,
    }));
  };

  const handleSubmit = async ({
    values,
    startIndex = 0,
    notSelected = false,
  }) => {
    try {
      setisloading(true);
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: isSubOrdinates
          ? SUBORDINATES_TITLE_WISE_ADOPTION_REPORT_TABLE_DATA
          : permissions?.includes("DASHBOARD HQ")
          ? COUNTRY_TITLE_WISE_GET_DATA
          : TITLE_WISE_GET_DATA,
        Type: "body",
        Data: {
          startDate: values?.formData?.startDate ?? formdata?.startDate,
          endDate: values?.formData?.endDate ?? formdata?.endDate,
          booksInput:
            selectedBooks?.length > 0
              ? selectedBooks?.map((item) => item?.bookID)
              : permissions?.includes("DASHBOARD HQ")
              ? ["ALL"]
              : [],
          endIndex: 10,
          startIndex: startIndex,
          notSelected: notSelected,
          searchText: formdata?.searchText ?? "",
          sortIndex: 0,
          sortDirection: "asc",
          ...(isSubOrdinates && {
            listOfUserIds: options?.salesRep?.map((item) => item?.userID),
          }),
        },
      });
      if (values?.formData?.startDate) {
        setformdata({
          startDate: values?.formData?.startDate,
          endDate: values?.formData?.endDate,
        });
      }

      if (result?.res) {
        setisloading(false);
        // toast.success(result?.res?.message);
        setgeneratedData(result?.res ?? []);
      }
    } catch (err) {
      setisloading(false);
      console.error(err);
    }
  };

  useEffect(() => {
    isSubOrdinates && dispatch(getJuniors());
  }, []);

  useEffect(() => {
    if (!formdata?.firstload) {
      setformdata((prev) => ({
        ...prev,
        firstload: true,
      }));
      formdata?.searchText && handleSubmit({ notSelected: false });
      return;
    }
    const delaysearcfun = setTimeout(async () => {
      formdata?.searchText && handleSubmit({ notSelected: false });
    }, 1000);
    return () => clearTimeout(delaysearcfun);
  }, [formdata?.searchText]);

  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const firstKey = Object.keys(filteredValue)[0];
      const firstValue = filteredValue[firstKey];
      if (firstValue) {
        const endpoints = {
          searchValue: TITLE_WISE_SEARCH_ADOPTION,
          major: GETSEARCH,
          minor: GETSEARCH,
        };

        try {
          const new_data = {
            searchValue: {
              search: firstValue,
              rowCount: 100,
            },
            major: {
              getThese: "major",
              q: firstValue,
            },
            minor: {
              getThese: "minor",
              q: firstValue,
            },
          };
          const data_type = {
            searchValue: "param",
            major: "body",
            minor: "body",
          };
          const Method = {
            searchValue: COMMON_API_GET_FUNCTION,
            major: COMMON_API_POST_FUNCTION,
            minor: COMMON_API_POST_FUNCTION,
          };
          const result = await Method[firstKey]({
            UrlPath: endpoints[firstKey],
            Type: data_type[firstKey],
            Data: new_data[firstKey],
            ISRETURNABLE: false,
          });

          setOptions((prevOptions) => ({
            ...prevOptions,
            [firstKey]: result?.object ?? result?.res?.object,
          }));
        } catch (error) {
          console.error(error);
        }
      }
    }, 1000);
    return () => clearTimeout(delaysearcfun);
  }, [filteredValue]);

  return (
    <div>
      <SimpleHeading title="Title Wise Adoption Report" />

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
              handleSubmit({ values: values, notSelected: false })
            }
          >
            {({ values }) => (
              <Form className="form_default">
                <div className="">
                  <h2 className="text-xl font-medium text-gray-700 mb-4">
                    Select the Book Search Option*
                  </h2>

                  <div
                    className={`grid grid-cols-1 md:grid-cols-${
                      isSubOrdinates ? 3 : 2
                    } gap-6`}
                  >
                    <div>
                      <div className="flex items-center space-x-4 mb-4">
                        <FormControl
                          name="titlesearch"
                          value="true"
                          label="Title Wise Search"
                          control="Radio"
                          IsAttached={true}
                          checked={selected?.titlesearch ?? false}
                          setfield={(value) => {
                            setOptions((prev) => ({
                              ...prev,
                              searchValue: [],
                            }));
                            setSelected(value);
                          }}
                        />
                        <FormControl
                          name="booksearch"
                          value="true"
                          label="Subject Wise Search"
                          control="Radio"
                          IsAttached={true}
                          checked={selected?.booksearch ?? false}
                          setfield={(value) => {
                            setOptions((prev) => ({
                              ...prev,
                              searchValue: [],
                            }));
                            setSelected(value);
                          }}
                        />
                      </div>
                      {selected.titlesearch ? (
                        <div className="mb-4">
                          <div className="block">
                            <label>Search Title Wise</label>
                            <input
                              name="formData.searchValue"
                              type={"text"}
                              placeholder={"e.g. Title, ISBN, Author, Edition"}
                              onChange={(e) => {
                                setfilterdValue((prev) => ({
                                  ...prev,
                                  searchValue: e.target.value,
                                }));
                              }} // onChange={(e) => {
                              //   onChangeVal && onChangeVal(e);
                              // }}
                            />
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-2 gap-2 mb-4">
                            <FormControl
                              control="CustomInputAutocomplete"
                              label={"Major"}
                              name={`formData.major`}
                              optionlablename={"code"}
                              optionlablevalue={"ID"}
                              options={options?.major}
                              onChange={(data) =>
                                setfilterdValue((prev) => ({
                                  major: data,
                                }))
                              }
                              onSelect={(value) => {
                                setSelected((prev) => ({
                                  ...prev,
                                  major: value,
                                }));
                                SearchSubjectWise({ Major: value });
                              }}
                              isrequired={true}
                            />
                            <FormControl
                              control="CustomInputAutocomplete"
                              label={"Minor"}
                              name={`formData.minor`}
                              optionlablename={"code"}
                              optionlablevalue={"ID"}
                              options={options?.minor}
                              onChange={(data) =>
                                setfilterdValue((prev) => ({
                                  minor: data,
                                }))
                              }
                              onSelect={(value) => {
                                setSelected((prev) => ({
                                  ...prev,
                                  minor: value,
                                }));
                                SearchSubjectWise({ Minor: value });
                              }}
                              isrequired={true}
                            />
                          </div>
                        </>
                      )}

                      <div className="grid grid-cols-2 gap-2">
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
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-600 mb-2">
                        Select the Books*
                      </label>
                      <select
                        multiple
                        className="w-full h-40 border-gray-300 rounded-md focus:border-[#292F7C] focus:ring focus:ring-[#3942B0] focus:ring-opacity-50"
                        onChange={handleSelectChange}
                        style={{
                          padding: "0px",
                        }}
                      >
                        {options?.searchValue?.map((item, index) => (
                          <option
                            key={index}
                            className="p-2 cursor-pointer"
                            value={JSON.stringify(item)}
                          >
                            {item?.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {isSubOrdinates && (
                      <div>
                        <label className="block text-gray-600 mb-2">
                          Select Sales Reps*
                        </label>
                        <select
                          multiple
                          className="w-full h-40 border-gray-300 rounded-md focus:border-[#292F7C] focus:ring focus:ring-[#3942B0] focus:ring-opacity-50 overflow-auto"
                          onChange={(e) => handleSelectChange1(e, "salesRep")}
                          style={{
                            padding: "0px",
                          }}
                        >
                          {JuniorsData?.map((item, index) => (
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
                    )}
                  </div>

                  <div className="flex justify-end gap-4 items-center mt-6">
                    <Button
                      type="submit"
                      text="Generate Report"
                      ClassName={"h-[40px]"}
                    />
                    {selectedBooks?.length > 0 && (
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
                          className="cursor-pointer addition_button w-[30px] h-[40px] rounded-[4px] flex items-center justify-center svgParent"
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
        </div>
      </ReportsAccordion>
      {generatedData?.object && generatedData?.object !== "NULL" && (
        <div className="mt-[1%] overflow-auto">
          <div className="py-[0.5rem]">
            <SearchBar
              placeholder="Search Title Wise Adoption..."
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
            columns={TitleWiseAdoptionGeneratedColumn}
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

export default TItleWiseAdoptionReport;
