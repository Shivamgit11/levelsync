import React, { useEffect, useState } from "react";
import SimpleHeading from "../Common/Controls/Headings/SimpleHeading";
import { Form, Formik } from "formik";
import FormControl from "../Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction";
import {
  ADD_BROWSE_ACTION_SAMPLE,
  GETSEARCH,
  GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
  GET_PERTICULAT_ACTION_CALL_SAMPLE,
} from "../../utils/Services/apiroutes";
import { toast } from "react-toastify";
import * as Yup from "yup";

const BrowseActionSample = ({ Data, handleClose, DeptId }) => {
  const [options, setOptions] = useState({
    isoption: [
      {
        id: 1,
        label: "yes",
      },
      {
        id: 2,
        label: "No",
      },
    ],
    possibility: [
      {
        id: "Low",
        label: "Low",
      },
      {
        id: "Medium",
        label: "Medium",
      },
      {
        id: "High",
        label: "High",
      },
    ],
    shipto: [
      {
        id: 1,
        label: "Contact",
      },
      {
        id: 2,
        label: "Institute",
      },
    ],
  });
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const [loading, setisloading] = useState(false);
  const [additionalFields, setAdditionalFields] = useState([]);
  const [formdata, setformdata] = useState(null); // Set initial state to null
  const handleChangeAuto = async (data, name) => {
    if (name?.length >= 3) {
      setselectedMultipleValue((prev) => ({
        [data]: name,
      }));
    }
  };

  const handleSubmit = async (values) => {
    setisloading(true);
    try {
      const new_data = {
        bookId:
          additionalFields?.length === 0
            ? [formdata?.bookId]
            : [formdata?.bookId, ...additionalFields?.map((item) => item?.id)],
        adoptedOrNot: values?.formData?.isadopted?.map((item) =>
          String(item?.isadopted)
        ),
        adoptionPossibility: values?.formData?.possibility?.map(
          (item) => item?.possibility
        ),
        shipTo: values?.formData?.isadopted?.map(
          (item) => values?.formData?.shipto
        ),
        contactNumber: formdata?.professorContactNumber,
        profId: formdata?.profId,
        instId: formdata?.instId,
        cspId: formdata?.cspId,
        contactAddId:
          values?.formData?.shipto === "1" ? formdata?.contactAddressId : 0,
        insttituteAddId:
          values?.formData?.shipto === "2" ? formdata?.instituteAddressId : 0,
        ...(DeptId && {
          deptId: DeptId,
        }),
      };

      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: ADD_BROWSE_ACTION_SAMPLE,
        Type: "body",
        Data: new_data,
      });

      if (result) {
        setisloading(false);
        toast.success(result?.message);
        handleClose();
      }
    } catch (err) {
      setisloading(false);
      console.error(er);
    }
  };

  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const firstValue = selectedMultipleValue[firstKey];
      if (firstValue) {
        const endpoints = {
          moretitles: GETSEARCH,
        };

        const new_data = {
          moretitles: { getThese: "bookCriteria", q: firstValue },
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
  useEffect(() => {
    (async () => {
      try {
        const result = await COMMON_API_GET_FUNCTION({
          UrlPath: `${GET_PERTICULAT_ACTION_CALL_SAMPLE}${Data?.cspId}`,
          ISRETURNABLE: false,
        });
        setformdata(result?.object?.[0] ?? result?.object); // Assuming formdata comes from this
      } catch (err) {
        console.error(err);
      }
    })();
  }, [Data]); // Depend on Data to avoid multiple fetches

  const validationSchema = Yup.object({
    formData: Yup.object({
      authorname: Yup.array()
        .of(
          Yup.object({
            authorname: Yup.string().required("Author name is required"),
          })
        )
        .required("At least one author name is required"),
      titlename: Yup.array()
        .of(
          Yup.object({
            titlename: Yup.string().required("Title name is required"),
          })
        )
        .required("At least one title name is required"),
      isadopted: Yup.array()
        .of(
          Yup.object({
            isadopted: Yup.string().required("Is Adopted is required"),
          })
        )
        .required("Is Adopted is required"),
      possibility: Yup.array()
        .of(
          Yup.object({
            possibility: Yup.string().required("Possibility is required"),
          })
        )
        .required("Possibility is required"),
      contactname: Yup.string().required("Contact Name is required"),
      contactnumber: Yup.string().required("Contact Number is required"),
      shipto: Yup.string().required("Ship To is required"),
    }),
  });

  if (!formdata) {
    return <div>Loading...</div>; // You can add a loading state if necessary
  }

  return (
    <div>
      {/* <SimpleHeading title={"Title Promoted"} /> */}

      <Formik
        initialValues={{
          formData: {
            authorname: [{ authorname: formdata?.authorName ?? "" }],
            titlename: [{ titlename: formdata?.titleName ?? "" }],
            isadopted: [{ isadopted: formdata?.isadopted ?? "2" }],
            possibility: [{ possibility: formdata?.possibility ?? "High" }],
            contactname: formdata?.professorName ?? "",
            contactnumber: formdata?.professorContactNumber ?? "",
            shipto: "",
          },
        }}
        enableReinitialize={true}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        {({ setFieldValue, values, errors }) => {
          return (
            <Form className="form_default max-h-[80vh] overflow-y-auto">
              {/* first section */}
              <div
                className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1rem] mb-[1.25rem]`}
              >
                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Author Name"}
                    name="formData.authorname.[0].authorname"
                    type={"text"}
                    isrequired={true}
                  />
                </div>
                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Title Name"}
                    name="formData.titlename.[0].titlename"
                    type={"text"}
                    isrequired={true}
                  />
                </div>

                <div>
                  <FormControl
                    control="SelectLabel"
                    label={"Is Adopted"}
                    name="formData.isadopted.[0].isadopted"
                    type={"text"}
                    options={options?.isoption}
                    isrequired={true}
                  />
                </div>

                {Number(values?.formData?.isadopted?.[0]?.isadopted) === 2 && (
                  <div>
                    <FormControl
                      control="SelectLabel"
                      label={"Possibility"}
                      name="formData.possibility.[0].possibility"
                      type={"text"}
                      options={options?.possibility}
                      isrequired={true}
                    />
                  </div>
                )}

                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Contact Name"}
                    name="formData.contactname"
                    type={"text"}
                    isrequired={true}
                  />
                </div>
                <div>
                  <FormControl
                    control="SelectLabel"
                    label={"Ship To"}
                    name="formData.shipto"
                    type={"text"}
                    options={options?.shipto}
                    isrequired={true}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1rem] mb-[1.25rem]">
                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Contact Number"}
                    name="formData.contactnumber"
                    type={"text"}
                    isrequired={true}
                  />
                </div>
              </div>

              <hr />
              {additionalFields?.map((item, index) => (
                <div>
                  {index > 1 && <hr />}
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1rem] mb-[1.25rem] mt-2`}
                  >
                    <div>
                      <FormControl
                        control="InputLabel"
                        label={"Author Name"}
                        name={`formData.authorname.[${index + 1}].authorname`}
                        type={"text"}
                        isrequired={true}
                      />
                    </div>
                    <div>
                      <FormControl
                        control="InputLabel"
                        label={"Title Name"}
                        name={`formData.titlename.[${index + 1}].titlename`}
                        type={"text"}
                        isrequired={true}
                      />
                    </div>

                    <div>
                      <FormControl
                        control="SelectLabel"
                        label={"Is Adopted"}
                        name={`formData.isadopted.[${index + 1}].isadopted`}
                        type={"text"}
                        options={options?.isoption}
                        isrequired={true}
                      />
                    </div>

                    {Number(
                      values?.formData?.isadopted?.[index + 1]?.isadopted
                    ) === 2 && (
                      <div>
                        <FormControl
                          control="SelectLabel"
                          label={"Possibility"}
                          name={`formData.possibility.[${
                            index + 1
                          }].possibility`}
                          type={"text"}
                          options={options?.possibility}
                          isrequired={true}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div className="grid grid-cols-1 md:grid-cols-3 justify-start">
                <div>
                  {" "}
                  <FormControl
                    control={"CustomInputAutocomplete"}
                    label="You can sample up to 2 more titles"
                    placeholdervalue={"Search Title"}
                    // inputvaluedata={selected?.titlepromoted?.[index]?.title}
                    // input={values?.[`titledata${index}`]}
                    name={"formData.moretitles"}
                    optionlablename={"title"}
                    optionlablevalue={"id"}
                    options={options?.moretitles}
                    onChange={(data) => handleChangeAuto(`moretitles`, data)}
                    isrequired={true}
                    type="text"
                    onSelect={(value) => {
                      if (additionalFields?.length === 2) {
                        toast.warning("You cannot select More than 2 Titles");
                      } else {
                        setAdditionalFields((prev) => [...prev, value]);
                        setFieldValue(
                          `formData.authorname.[${
                            additionalFields?.length === 0 ? 1 : 2
                          }].authorname`,
                          value?.author
                        );
                        setFieldValue(
                          `formData.titlename.[${
                            additionalFields?.length === 0 ? 1 : 2
                          }].titlename`,
                          value?.title
                        );
                        setFieldValue(
                          `formData.isadopted.[${
                            additionalFields?.length === 0 ? 1 : 2
                          }].isadopted`,
                          2
                        );
                        setFieldValue(
                          `formData.possibility.[${
                            additionalFields?.length === 0 ? 1 : 2
                          }].possibility`,
                          "High"
                        );
                      }
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-end mt-[1.25rem] gap-4">
                <div>
                  <Button
                    type="submit"
                    text="Save"
                    disabled={loading}
                    loading={loading}
                  />
                </div>
                <div>
                  <Button type="button" text="Close" click={handleClose} />
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default BrowseActionSample;
