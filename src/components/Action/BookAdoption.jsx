import React, { useEffect, useState } from "react";
import { Formik, Form, FieldArray } from "formik";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import Loader from "../Common/Loader";
import FormControl from "../../components/Common/Controls/FormControl";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction"; // Import your API function here
import {
  ADD_BOOK_ADOPTION,
  GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
  GET_PERTICULAT_BOOK_ADOPTION,
  GETSEARCH,
} from "../../utils/Services/apiroutes";
import moment from "moment";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";

const BookAdoption = ({
  showHeader = true,
  HandleClose,
  Data,
  showAdditionButton = false,
  cspId,
}) => {
  const [loading, setLoading] = useState(false);
  const [selectedMultipleValue, setSelectedMultipleValue] = useState({});
  const [formdata, setformdata] = useState();
  const [selected, setSelected] = useState({ titleadopted: [] });
  const [refreshValue, setRefreshValue] = useState(false);
  const [options, setOptions] = useState({
    UniversityName: [],
    Professor: [],
    title: [],
  });
  const modalData = useSelector((state) => state.modal.modalData);
  const dispatch = useDispatch();
  const linksGroup = [
    { label: "Title Adopted", type: "Select", name: "title" },
    { label: "Adopted Quantity", type: "number", name: "quantity" },
  ];

  const handleChangeAuto = async (data, name) => {
    if (name?.length >= 3) {
      setSelectedMultipleValue((prev) => ({
        [data]: name,
      }));
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      setLoading(true);
      setRefreshValue(false);
      const new_data = {
        ...(!showHeader &&
          !showAdditionButton && {
            bookAdoptionId: Number(modalData?.data?.bookadoptionID),
          }),
        ...(cspId && {
          cspId: Number(cspId),
        }),
        ...(formdata?.cspId && {
          cspId: Number(formdata?.cspId),
        }),
        profId: selected?.profID?.profId,
        profName: selected?.profID?.profName,
        instId: selected?.profID?.instId,
        instName: selected?.profID?.instName,
        bookId: selected?.titleadopted?.map((item) => item?.id),
        titleName: selected?.titleadopted?.map((item) => item?.title),
        quantity: values?.formData?.links?.map((item) => item?.quantity),
        // adoptionMonthAndYear: moment(values?.formData?.adoptionMonth).format("YYYY-MM"),
        adoptionMonthAndYear: values?.formData?.links?.map((item) =>
          moment(item?.adoptionMonth).format("MMMM YYYY")
        ),
        // adoptionMonth: moment(values?.formData?.adoptionMonth).format("MMMM"),
        // adoptionyear: moment(values?.formData?.adoptionMonth).format("YYYY"),
      };

      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: ADD_BOOK_ADOPTION,
        Type: "body",
        Data: new_data,
      });
      if (result) {
        setLoading(false);
        setRefreshValue(true);
        setSelected({ titleadopted: [] });
        toast.success(result?.message);
        !showHeader && HandleClose && HandleClose();
        !showHeader && dispatch(setIsOpen(false));

        resetForm();
      }
    } catch (err) {
      setLoading(false);
      toast.error("Failed to submit.");
    }
  };

  const validationSchema = Yup.object({
    formData: Yup.object({
      profID: Yup.string().required("Professor name is required"),
      instID: Yup.string().required("Institute name is required"),
      // adoptionMonth: Yup.string().required("Adoption month is required"),
      links: Yup.array()
        .of(
          Yup.object().shape({
            title: Yup.string().required("Title is required"), // Title Adopted is mandatory
            quantity: Yup.number()
              .required("Quantity is required") // Adopted Quantity is mandatory
              .positive("Quantity must be a positive number")
              .integer("Quantity must be an integer"),
          })
        )
        .required("At least one link is required"), // At least one link is required
    }),
  });

  useEffect(() => {
    const delaySearchFunction = setTimeout(async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const firstValue = selectedMultipleValue[firstKey];
      if (firstValue) {
        const endpoints = {
          profID: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
          titleadopted0: GETSEARCH,
          titleadopted1: GETSEARCH,
          titleadopted2: GETSEARCH,
          titleadopted3: GETSEARCH,
          titleadopted4: GETSEARCH,
          titleadopted5: GETSEARCH,
          titleadopted6: GETSEARCH,
          titleadopted7: GETSEARCH,
          titleadopted8: GETSEARCH,
          // Add more endpoints as needed for other titles
        };

        const new_data = {
          profID: { getThese: "profAsperseacrh", q: firstValue },
          titleadopted0: { getThese: "bookCriteria", q: firstValue },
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
    return () => clearTimeout(delaySearchFunction);
  }, [selectedMultipleValue]);

  useEffect(() => {
    if (!showHeader && !showAdditionButton && modalData?.data?.bookadoptionID) {
      (async () => {
        const result = await COMMON_API_GET_FUNCTION({
          UrlPath: GET_PERTICULAT_BOOK_ADOPTION,
          Type: "param",
          Data: {
            bookAdoptionId: modalData?.data?.bookadoptionID,
          },
          ISRETURNABLE: false,
        });

        let result_data = result?.object?.[0];

        setformdata(result_data);
        setOptions((prev) => ({
          ...prev,
          profID: [
            {
              profName: result_data?.profName,
              profId: result_data?.profID,
              instId: result_data?.instID,
              instName: result_data?.instName,
            },
          ],
        }));

        setSelected((prev) => ({
          ...prev,
          profID: {
            profName: result_data?.profName,
            profId: result_data?.profID,
            instId: result_data?.instID,
            instName: result_data?.instName,
          },
          titleadopted: [
            {
              id: result_data?.bookID,
              title: result_data?.title,
            },
          ],
        }));
      })();
    }
  }, [showHeader]);

  useEffect(() => {
    if (Data?.SelecteOption) {
      setformdata({
        profName: Data?.formData?.profID,
        instName: Data?.SelecteOption?.profID?.instName,
        title: Data?.SelecteOption?.titlepromoted?.[0]?.title,
      });
      setOptions((prev) => ({
        ...prev,
        profID: [
          {
            profName: Data?.SelecteOption?.profID?.profName,
            profId: Data?.SelecteOption?.profID?.profId,
            instId: Data?.SelecteOption?.profID?.instId,
            instName: Data?.SelecteOption?.profID?.instName,
          },
        ],
      }));

      setSelected((prev) => ({
        ...prev,
        profID: {
          profName: Data?.SelecteOption?.profID?.profName,
          profId: Data?.SelecteOption?.profID?.profId,
          instId: Data?.SelecteOption?.profID?.instId,
          instName: Data?.SelecteOption?.profID?.instName,
        },
        titleadopted: Data?.SelecteOption?.titlepromoted?.map((item) => ({
          id: item?.id ?? item?.bookId,
          title: item?.title,
        })),
      }));
    }
  }, [Data]);
  return (
    <div className="">
      <Formik
        initialValues={{
          formData: {
            profID: formdata?.profName ?? "",
            adoptionMonth: formdata?.adoptionMonth
              ? moment(formdata?.adoptionsubmition)?.format("YYYY-MM")
              : "",
            instID: formdata?.instName ?? "",
            links:
              Data?.SelecteOption?.titlepromoted?.length > 0
                ? Data.SelecteOption.titlepromoted.map((item) => ({
                    title: item?.title,
                    quantity: "",
                    adoptionMonth: item?.adoptionMonth
                      ? moment(item?.adoptionsubmition)?.format("YYYY-MM")
                      : "",
                  }))
                : [
                    {
                      title: formdata?.title,
                      quantity: formdata?.quantity,
                      adoptionMonth: formdata?.adoptionMonthYear
                        ? moment(formdata?.adoptionsubmition)?.format("YYYY-MM")
                        : "",
                    },
                  ],
          },
        }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
        enableReinitialize
      >
        {({ values, setFieldValue, errors }) => (
          <Form className="form_default">
            <Loader loading={loading} />
            {showHeader && (
              <div>
                <FormikControl
                  control="SimpleHeading"
                  title={"Book Adoption"}
                />
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1rem] mb-[1.25rem]">
              <div>
                <FormControl
                  control="CustomInputAutocomplete"
                  label={"Professor Name"}
                  name={`formData.profID`}
                  placeholdervalue={"Search Professor Name"}
                  optionlablename={"profName"}
                  optionlablevalue={"profId"}
                  inputvaluedata={values?.formData?.profID}
                  options={options?.profID}
                  onChange={(data) => handleChangeAuto(`profID`, data)}
                  onSelect={(value) => {
                    setSelected((prevOptions) => ({
                      ...prevOptions,
                      [`profID`]: value,
                    }));
                    setFieldValue(`formData.instID`, value?.instName);
                  }}
                  isrequired={true}
                  disabled={!showHeader}
                />
              </div>
              <div>
                <FormControl
                  control="InputLabel"
                  label={"University/Institute"}
                  name="formData.instID"
                  inputvaluedata={values.formData.instID}
                  type={"text"}
                  disabled={true}
                  isrequired={true}
                />
              </div>
              {/* <div>
                <FormikControl
                  control="InputLabel"
                  label={"Adoption Month and Year"}
                  name="formData.adoptionMonth"
                  type={"month"}
                  isrequired={true}
                />
              </div> */}
            </div>

            <FieldArray name="formData.links">
              {({ push, remove }) => (
                <div>
                  {values?.formData?.links?.map((data, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-1 lg:grid-col-3 md:grid-cols-3 gap-[1rem] mb-[1.25rem]"
                    >
                      <div>
                        <FormControl
                          control="CustomInputAutocomplete"
                          label={"Title Adopted"}
                          placeholdervalue={"Search Title"}
                          name={`formData.links[${index}].title`}
                          inputvaluedata={
                            values?.formData?.links?.[index]?.title
                          }
                          onChange={(data) =>
                            handleChangeAuto(`titleadopted${index}`, data)
                          }
                          showError={Boolean(
                            errors?.formData?.links?.[index]?.title
                          )}
                          Err={errors?.formData?.links?.[index]?.title}
                          options={options?.[`titleadopted${index}`]}
                          optionlablename={"title"}
                          optionlablevalue={"id"}
                          selectedValue={selected?.titleadopted?.[index]}
                          RefreshValue={refreshValue}
                          onSelect={(value) => {
                            setSelected((prevOptions) => {
                              const updatedTitlePromoted = [
                                ...prevOptions.titleadopted,
                              ];
                              updatedTitlePromoted[index] = value;

                              return {
                                ...prevOptions,
                                titleadopted: updatedTitlePromoted,
                              };
                            });
                          }}
                          isrequired={true} // Make Title Adopted mandatory
                        />
                      </div>

                      <div>
                        <FormControl
                          control="InputLabel"
                          label={"Adopted Quantity"}
                          type={"number"}
                          name={`formData.links[${index}].quantity`}
                          // showError={Boolean(
                          //   errors?.formData?.links?.[index]?.quantity
                          // )}
                          // Err={errors?.formData?.links?.[index]?.quantity}
                          isrequired={true} // Make Adopted Quantity mandatory
                        />
                      </div>
                      <div>
                        <div>
                          <FormikControl
                            control="InputLabel"
                            label={"Adoption Month and Year"}
                            name={`formData.links[${index}].adoptionMonth`}
                            type={"month"}
                            isrequired={true}
                          />
                        </div>
                      </div>

                      {showHeader && (
                        <div
                          className={`${
                            index === values?.formData?.links.length - 1
                              ? "addition_button"
                              : "substraction_button"
                          } w-[10%] text-center flex justify-center items-center cursor-pointer rounded-[5px] mt-[1.5rem] max-h-[40px]`}
                          onClick={() => {
                            if (index === values?.formData?.links.length - 1) {
                              push({ title: "", quantity: "" }); // Reset values when adding a new row
                            } else {
                              remove(index);
                            }
                          }}
                        >
                          {index === values?.formData?.links.length - 1
                            ? "+"
                            : "-"}
                        </div>
                      )}

                      {showAdditionButton && (
                        <div
                          className={`${
                            index === values?.formData?.links.length - 1
                              ? "addition_button"
                              : "substraction_button"
                          } w-[10%] text-center flex justify-center items-center cursor-pointer rounded-[5px] mt-[1.5rem] max-h-[40px]`}
                          onClick={() => {
                            if (index === values?.formData?.links.length - 1) {
                              push({ title: "", quantity: "" }); // Reset values when adding a new row
                            } else {
                              remove(index);
                            }
                          }}
                        >
                          {index === values?.formData?.links.length - 1
                            ? "+"
                            : "-"}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </FieldArray>

            <div className="w-[100%] text-end">
              <Button
                type="submit"
                text={"Submit"}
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

export default BookAdoption;
