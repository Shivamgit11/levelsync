import React, { useEffect, useState } from "react";
import { Formik, Form, FieldArray } from "formik";
import * as Yup from "yup";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import Loader from "../Common/Loader";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction"; // Import your API function here
import {
  ADD_SALES_PIPELINE,
  GETSEARCH,
  GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
  GET_PERTICULAT_SALES_PIPELINE,
} from "../../utils/Services/apiroutes";
import { toast } from "react-toastify";
import FormControl from "../../components/Common/Controls/FormControl";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";

const SalesPipeLine = ({ showHeader = true, HandleCLose }) => {
  const [loading, setLoading] = useState(false);
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const [formdata, setformdata] = useState();
  const [selected, setSelected] = useState({ instName: [], titleadopted: [] });
  const [options, setOptions] = useState({
    instName: [],
    title: [],
  });
  const dispatch = useDispatch();
  const modalData = useSelector((state) => state.modal.modalData);

  const handleChangeAuto = async (name, query) => {
    if (query?.length >= 3) {
      setselectedMultipleValue((prev) => ({
        [name]: query,
      }));
    }
  };

  const handle = async (values, { resetForm }) => {
    try {
      setLoading(true);
      //moment(new Date()).format("YYYY-MM-DDTHH:mm")
      const new_data = {
        // instName: selected.instName.map((item) => item.instName),
        ...(!showHeader && {
          salesPipeId: Number(modalData?.data?.salesPipeId),
        }),
        instName: values?.formData?.flatMap((item) =>
          Array(item.links.length).fill(item.instName)
        ),
        // title: selected.titleadopted.map((item) => item.title),
        title: values?.formData?.flatMap((item) =>
          item.links.map((link) => link.title)
        ),
        // monthOfSale: values.formData.flatMap((item) =>
        //   item.links.map((obj) =>
        //     moment(obj.selectedmonth.trim()).format("MMMM YYYY")
        //   )
        // ),
        monthOfSale: values?.formData?.flatMap((item) =>
          item.links.map((link) =>
            moment(link.selectedmonth.trim()).format("MMMM YYYY")
          )
        ),
        // enrolementSize: values.formData.map((item) =>
        //   Number(item.enrolementSize)
        // ),
        enrolementSize: values?.formData?.flatMap((item) =>
          Array(item.links.length).fill(item.enrolementSize)
        ),
        // salesForecast: values.formData.map((item) =>
        //   Number(item.salesForecast)
        // ),
        salesForecast: values?.formData?.flatMap((item) =>
          Array(item.links.length).fill(item.salesForecast)
        ),
        // deptName: selected.instName.map((item) => item.deptName ?? "rowdata"),
      };

      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: ADD_SALES_PIPELINE,
        Type: "body",
        Data: new_data,
      });

      if (result) {
        setLoading(false);
        toast.success(result.message);
        resetForm();
        !showHeader && HandleCLose && HandleCLose();
        !showHeader && dispatch(setIsOpen(false));
      }
    } catch (err) {
      setLoading(false);
      console.error(err);
    }
  };

  const validationSchema = Yup.object({
    formData: Yup.array().of(
      Yup.object({
        instName: Yup.string().required(
          "Institute/University Name is required"
        ),
        // instID: Yup.string().required("Institute/University ID is required"),
        enrolementSize: Yup.number()
          .required("Quantity  is required")
          .positive("Quantity  must be a positive number")
          .integer("Quantity  must be an integer"),
        salesForecast: Yup.number()
          .required("Sales Forecast is required")
          .positive("Sales forecast must be a positive number"),
        links: Yup.array().of(
          Yup.object({
            title: Yup.string().required("Title is required"),
            selectedmonth: Yup.string().required("Month of Sale is required"),
          })
        ),
      })
    ),
  });

  useEffect(() => {
    if (!showHeader) {
      (async () => {
        const result = await COMMON_API_GET_FUNCTION({
          UrlPath: GET_PERTICULAT_SALES_PIPELINE,
          Type: "param",
          ISRETURNABLE: false,
          Data: {
            salesPipeId: modalData?.data?.salesPipeId,
          },
        });
        setformdata(result?.object);
      })();
    }
  }, [showHeader]);

  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const firstValue = selectedMultipleValue[firstKey];
      if (firstValue) {
        const endpoints = {
          instName: GETSEARCH,
          profID: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
          title: GETSEARCH,
          titleadopted1: GETSEARCH,
          titleadopted2: GETSEARCH,
          titleadopted3: GETSEARCH,
          titleadopted4: GETSEARCH,
          titleadopted5: GETSEARCH,
          titleadopted6: GETSEARCH,
          titleadopted7: GETSEARCH,
          titleadopted8: GETSEARCH,
        };

        const new_data = {
          instName: { getThese: "univAndInst", q: firstValue },
          profID: { getThese: "profAsperseacrh", q: firstValue },
          title: { getThese: "bookCriteria", q: firstValue },
          titleadopted1: { getThese: "bookCriteria", q: firstValue },
          titleadopted2: { getThese: "bookCriteria", q: firstValue },
          titleadopted3: { getThese: "bookCriteria", q: firstValue },
          titleadopted4: { getThese: "bookCriteria", q: firstValue },
          titleadopted5: { getThese: "bookCriteria", q: firstValue },
          titleadopted6: { getThese: "bookCriteria", q: firstValue },
          titleadopted7: { getThese: "bookCriteria", q: firstValue },
          titleadopted8: { getThese: "bookCriteria", q: firstValue },
        };

        try {
          const result = await COMMON_API_POST_FUNCTION({
            UrlPath: endpoints[firstKey],
            Type: "body",
            Data: new_data[firstKey],
          });
          setOptions((prevOptions) => ({
            ...prevOptions,
            [firstKey]: result?.res?.object ?? [],
          }));
        } catch (error) {
          console.error(error);
        }
      }
    }, 1000);
    return () => clearTimeout(delaysearcfun);
  }, [selectedMultipleValue]);

  return (
    <div>
      <Formik
        initialValues={{
          formData: [
            {
              instName: formdata?.instName ?? "",
              // instID: "",
              enrolementSize: formdata?.enrolementSize ?? "",
              salesForecast: formdata?.salesForecast ?? "",
              links: [
                {
                  title: formdata?.title ?? "",
                  selectedmonth: formdata?.monthOfSale
                    ? moment(formdata?.monthOfSale).format("YYYY-MM")
                    : "",
                },
              ],
            },
          ],
          amp: [
            {
              newField1: "",
              subFields: [{ subField1: "" }],
            },
          ],
        }}
        validationSchema={validationSchema}
        onSubmit={(values, formikHelpers) => handle(values, formikHelpers)}
        enableReinitialize
      >
        {({ values, errors, handleSubmit, setFieldValue, resetForm }) => (
          <Form className="form_default">
            <Loader loading={loading} />
            {showHeader && (
              <div>
                <FormikControl
                  control="SimpleHeading"
                  title={"Sales Pipeline"}
                />
              </div>
            )}

            {/* AMP FieldArray */}
            <FieldArray name="formData">
              {({ push, remove }) => (
                <div>
                  {values.formData.map((data, index) => (
                    <div
                      key={index}
                      className={` ${
                        index > 0 ? "border-t-4 border-[#CDDEFF]" : ""
                      }`}
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1rem] mb-[1.25rem]">
                        {/* Institute/University Name */}
                        <div>
                          <FormControl
                            control="CustomInputAutocomplete"
                            placeholdervalue={"Select Institute/University"}
                            label={"Institute/University Name"}
                            name={`formData.${index}.instName`}
                            inputvaluedata={values?.formData?.[index]?.instName}
                            optionlablename={"instName"}
                            options={options.instName}
                            onChange={(data) =>
                              handleChangeAuto("instName", data)
                            }
                            onSelect={(value) => {
                              setSelected((prevOptions) => ({
                                ...prevOptions,
                                instName: [
                                  ...prevOptions.instName.slice(0, index),
                                  value,
                                  ...prevOptions.instName.slice(index + 1),
                                ],
                              }));
                            }}
                            isrequired
                          />
                        </div>

                        {/* Enrolment Size */}
                        <div>
                          <FormControl
                            control="InputLabel"
                            label={"Quantity"}
                            // placeholder="Add Quantity"
                            name={`formData.${index}.enrolementSize`}
                            inputvaluedata={data.enrolementSize}
                            type="number"
                            isrequired
                          />
                        </div>

                        {/* Sales Forecast */}
                        <div>
                          <FormControl
                            control="InputLabel"
                            label={"Sale Forecast (Amount)"}
                            name={`formData.${index}.salesForecast`}
                            inputvaluedata={data.salesForecast}
                            type="number"
                            isrequired
                          />
                        </div>
                      </div>

                      {/* Nested FieldArray inside formData */}
                      <FieldArray name={`formData.${index}.links`}>
                        {({ push: pushLink, remove: removeLink }) => (
                          <div>
                            {data.links.map((link, linkIndex) => (
                              <div
                                key={linkIndex}
                                className="grid grid-cols-1 lg:grid-cols-3 gap-[1rem] mb-[1.25rem]"
                              >
                                {/* Title Field */}
                                <div>
                                  <FormControl
                                    control="CustomInputAutocomplete"
                                    placeholdervalue={"Search Title"}
                                    label={"Title"}
                                    name={`formData.${index}.links.${linkIndex}.title`}
                                    inputvaluedata={link.title}
                                    optionlablename={"title"}
                                    options={options.title}
                                    onChange={(data) =>
                                      handleChangeAuto("title", data)
                                    }
                                    onSelect={(value) => {
                                      setSelected((prevOptions) => ({
                                        ...prevOptions,
                                        titleadopted: [
                                          ...prevOptions.titleadopted.slice(
                                            0,
                                            linkIndex
                                          ),
                                          value,
                                          ...prevOptions.titleadopted.slice(
                                            linkIndex + 1
                                          ),
                                        ],
                                      }));
                                    }}
                                    isrequired
                                  />
                                </div>

                                {/* Month Of Sale Field */}
                                <div>
                                  <FormControl
                                    control="InputLabel"
                                    label="Month Of Sale"
                                    placeholder="Select Month"
                                    name={`formData.${index}.links.${linkIndex}.selectedmonth`}
                                    type="month"
                                    Mindate={new Date()}
                                    isrequired
                                  />
                                </div>

                                {/* Add/Remove Link Button */}
                                {showHeader && (
                                  <div
                                    className={`w-[10%] text-center flex justify-center items-center cursor-pointer rounded-[5px] mt-[1.5rem] max-h-[40px] ${
                                      linkIndex === data.links.length - 1
                                        ? "addition_button"
                                        : "substraction_button"
                                    }`}
                                    onClick={() => {
                                      if (linkIndex === data.links.length - 1) {
                                        pushLink({
                                          title: "",
                                          selectedmonth: "",
                                        });
                                      } else {
                                        removeLink(linkIndex);
                                      }
                                    }}
                                  >
                                    {linkIndex === data.links.length - 1
                                      ? "+"
                                      : "-"}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </FieldArray>
                    </div>
                  ))}

                  {/* Add Button for formData */}
                  {showHeader && (
                    <div
                      className="addition_button w-[10%] text-center flex justify-center items-center cursor-pointer rounded-[5px]"
                      onClick={() =>
                        push({
                          instName: "",
                          instID: "",
                          enrolementSize: "",
                          salesForecast: "",
                          links: [{ title: "", selectedmonth: "" }],
                        })
                      }
                    >
                      +
                    </div>
                  )}
                </div>
              )}
            </FieldArray>

            {/* Buttons */}
            <div className="flex justify-end mt-[1.25rem] gap-4">
              <Button type="submit" text={!showHeader ? "Update" : "Save"} />
              <Button
                type="button"
                text={!showHeader ? "Close" : "Clear"}
                click={() => {
                  !showHeader ? dispatch(setIsOpen(false)) : resetForm();
                }}
                loading={loading}
                disabled={loading}
              />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default SalesPipeLine;
