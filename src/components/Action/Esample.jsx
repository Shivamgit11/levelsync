import React, { useState, useEffect } from "react";
import Button from "../../components/Common/Buttons/Default";
import FormikControl from "../Common/Controls/FormControl";
import { Formik, Form } from "formik";
import Loader from "../Common/Loader";
import { COMMON_API_POST_FUNCTION } from "../../utils/Services/apifunction";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ADD_E_SAMPLE, GETSEARCH } from "../../utils/Services/apiroutes";
import * as Yup from "yup";

const EsampleComponent = () => {
  const [loading, setloading] = useState(false);
  const [selected, setselected] = useState();
  const [options, setOptions] = useState({
    Professor: [],
    Tittle: [],
  });
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const navigate = useNavigate();
  const handleChangeAuto = async (data, name) => {
    if (name?.length >= 3) {
      setselectedMultipleValue((prev) => ({
        [data]: name,
      }));
    }
  };

  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const firstValue = selectedMultipleValue[firstKey];
      if (firstValue) {
        const endpoints = {
          bookCriteria: GETSEARCH,
          profID: GETSEARCH,
        };

        const new_data = {
          bookCriteria: { getThese: "bookCriteria", q: firstValue },
          profID: { getThese: "profAsperseacrhforsample", q: firstValue },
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

  function AutoCompleteSelectionHandler(val) {
    setselected((pre) => {
      return { ...pre, ...val };
    });
  }


  const handle = async (values, { resetForm }) => {
    try {
      setloading(true);

      const new_data = {
        title: selected?.title,
        bookId: selected?.id,
        // professorName: selected?.profName,
        profId: selected?.profId,
        instId: selected?.instId,
        instituteName: selected?.instName,
        contactNumber: values?.formData?.contNum,
        firstName: selected?.firstName,
        lastName: selected?.lastname,
        addId: selected?.addId,
        emailId: selected?.profEmail,
        professorName: selected?.profInfo,
      };
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: ADD_E_SAMPLE,
        Type: "body",
        Data: new_data,
      });
      if (result) {
        toast.success(result?.message);
        setloading(false);
        resetForm();
      }
    } catch (err) {
      toast.error(err);
      setloading(false);
    }
  };

  const validationSchema = Yup.object({
    formData: Yup.object({
      courseID: Yup.string().required("Title is required"),
      emailID: Yup.string().required("Email Id is required"),
      instName: Yup.string().required("Intitute is required"),
      contNum: Yup.string().required("Contact Number is required"),
      profID: Yup.string().required("Professor Name is Required"),
    }),
  });

  return (
    <div className="">
      <Formik
        initialValues={{
          formData: {
            courseID: "",
            profID: "",
            emailID: "",
            instName: "",
            contNum: "",
          },
        }}
        onSubmit={handle}
        validationSchema={validationSchema}
      >
        {({ setFieldValue, values, resetForm }) => {
          return (
            <Form className="form_default">
              {/* <Loader loading={loading} /> */}
              <div>
                <FormikControl control="SimpleHeading" title={"E-Sample"} />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]">
                <div className="flex gap-2">
                  <div className="w-[95%]">
                    {" "}
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Title for e-sampling"}
                      optionlablename={"title"}
                      optionlablevalue={"isbn"}
                      options={options.bookCriteria}
                      inputvaluedata={values?.formData?.courseID}
                      name="formData.courseID"
                      onChange={(data) =>
                        handleChangeAuto(`bookCriteria`, data)
                      }
                      getselectvalue={selected}
                      onSelect={(val) => AutoCompleteSelectionHandler(val)}
                      isrequired={true}
                    />
                  </div>
                  <div
                    className={
                      "addition_button w-[5%] text-center flex justify-center items-center cursor-pointer rounded-[5px] mt-[1.6rem] W-[10%] h-[40px]"
                    }
                    onClick={() => {
                      navigate("/action/contact");
                    }}
                  >
                    +
                  </div>
                </div>
                <div>
                  <FormikControl
                    control="CustomInputAutocomplete"
                    placeholdervalue={"Search Professor Name"}
                    label={"Professor Name"}
                    name={`formData.profID`}
                    inputvaluedata={values.formData.profID}
                    optionlablename={"profInfo"}
                    optionlablevalue={"profId"}
                    options={options?.profID}
                    onChange={(data) => handleChangeAuto(`profID`, data)}
                    onSelect={(value) => {
                      AutoCompleteSelectionHandler(value);
                      // setFieldValue(`formData.profID`, value?.profInfo);
                      setFieldValue(`formData.instName`, value?.instName);
                      setFieldValue(`formData.emailID`, value?.profEmail);
                      setFieldValue(`formData.contNum`, value?.profContact);
                    }}
                    isrequired={true}
                  />
                </div>
                <div>
                  <FormikControl
                    control="InputLabel"
                    label={"Email Address"}
                    type={"email"}
                    name="formData.emailID"
                    isrequired={true}
                  />
                </div>
                <div>
                  <FormikControl
                    control="InputLabel"
                    label={"Institute"}
                    type={"text"}
                    name="formData.instName"
                    isrequired={true}
                  />
                </div>

                <div>
                  <FormikControl
                    control="InputLabel"
                    type={"text"}
                    label={"Contact Number"}
                    name="formData.contNum"
                    isrequired={true}
                  />
                </div>
              </div>

              <div className="flex justify-end mt-[1.25rem] gap-4">
                <div>
                  <Button
                    type="submit"
                    text="Save"
                    loading={loading}
                    disabled={loading}
                  />
                </div>
                <div>
                  <Button
                    type="button"
                    text="Clear"
                    click={() => resetForm()}
                  />
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default EsampleComponent;
