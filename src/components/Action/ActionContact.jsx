import React, { Fragment, useEffect, useState } from "react";
import FormikControl from "../../components/Common/Controls/FormControl";
import Loader from "../Common/Loader";
import Button from "../../components/Common/Buttons/Default";
import {
  GETDEAPARTMENTAPI,
  getAutoSuggestDataForAddBook,
  GETSTATEBYSTATEAPI,
  ADDCONTACTAPI,
  GETALLSTATEAPI,
  COMMON_API_POST_FUNCTION,
  COMMON_API_GET_FUNCTION,
} from "../../utils/Services/apifunction";
import { Form, Formik } from "formik";
import { toast } from "react-toastify";
import * as Yup from "yup";
import {
  GETSEARCH,
  GET_PERTICULAR_CONTACT_BY_ID,
} from "../../utils/Services/apiroutes";
import { useDispatch, useSelector } from "react-redux";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";

const ActionContact = ({ showHeader = true, HandleClose }) => {
  const [loading, setloading] = useState(false);
  const [submissionLoading, setSubmissionLoading] = useState(false);
  const [university, setuniversity] = useState("");
  const [formdata, setformdata] = useState();
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const modalData = useSelector((state) => state.modal.modalData);
  const dispatch = useDispatch();
  const [options, setOptions] = useState({
    UniversityName: [],
    Department: [],
    state: [],
    contactType: [
      { id: 3, label: "Professor", value: "Professor" },
      { id: 1, label: "Principal", value: "Principal" },
      { id: 2, label: "Librarian", value: "Librarian" },
      { id: 4, label: "Director", value: "Director" },
    ],
    salutationOptions: [
      { id: 1, label: "Mr.", value: "Mr." },
      { id: 2, label: "Ms.", value: "Ms." },
      { id: 3, label: "Mrs.", value: "Mrs." },
      { id: 4, label: "Prof.", value: "Prof." },
      { id: 5, label: "Dr.", value: "Dr." },
    ],
  });
  const [selected, setSelected] = useState({
    UniversityName: "",
  });

  const handleChangeAuto = async (data) => {
    if (data) {
      const new_data = { getThese: "univAndInst", q: data };
      const result = await getAutoSuggestDataForAddBook(new_data);
      if (result?.status === true) {
        const newMajorData = result?.object?.map((item) => ({
          ...item,
          id: item?.instId,
          label: item?.instName,
          value: item?.instName,
          stateId: item?.stateId,
        }));

        setOptions((prevOptions) => ({
          ...prevOptions,
          ["UniversityName"]: newMajorData,
        }));
      } else {
        // setOptions([]);
      }
    }
  };

  function AutoCompleteSelectionHandler(val) {
    setSelected((pre) => {
      return { ...pre, ...val };
    });
  }
  const fetchDepartment = async () => {
    try {
      if (selected?.UniversityName?.instId) {
        const result = await GETDEAPARTMENTAPI(
          selected?.UniversityName?.id ?? selected?.UniversityName?.instId
        );
        if (result?.status == true) {
          const newMajorData = result?.object?.map((item) => ({
            id: item?.deptID,
            label: item?.deptName,
            value: item?.deptName,
          }));
          setOptions((prevOptions) => ({
            ...prevOptions,
            ["Department"]: newMajorData,
          }));
        } else {
          // Handle the case when result.status is not true
        }
      }
    } catch (error) {
      console.error("Error in fetchDepartment:", error);
      // Handle the error, you may want to show a message to the user
    }
  };
  const fetchState = async () => {
    try {
      if (selected?.UniversityName?.id) {
        setloading(true);
        const result = await GETALLSTATEAPI(selected?.UniversityName?.id);
        if (result?.status == true) {
          setloading(false);
          const newMajorData = result?.object?.map((item) => ({
            id: item?.stateID,
            label: item?.state,
            value: item?.state,
          }));
          setOptions((prevOptions) => ({
            ...prevOptions,
            ["state"]: newMajorData,
          }));
        } else {
          setloading(false);
          // Handle the case when result.status is not true
        }
      }
    } catch (error) {
      setloading(false);
      console.error("Error in fetchState:", error);
      // Handle the error, you may want to show a message to the user
    }
  };

  const handleChangeAutoCity = async (data, name) => {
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
          city: GETSEARCH,
        };

        try {
          const new_data = {
            getThese: "cityaccordingstate",
            q: firstValue,
            stateId: selected?.state?.id,
          };
          const result = await COMMON_API_POST_FUNCTION({
            UrlPath: endpoints[firstKey],
            Type: "body",
            Data: new_data,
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
    fetchDepartment();
  }, [selected?.UniversityName]);
  useEffect(() => {
    fetchState();
  }, [selected]);

  useEffect(() => {
    if (!showHeader) {
      (async () => {
        const result = await COMMON_API_GET_FUNCTION({
          UrlPath: GET_PERTICULAR_CONTACT_BY_ID,
          Type: "param",
          Data: {
            professorId: modalData?.data?.profId,
          },
          ISRETURNABLE: false,
        });
        setformdata(result?.object);
        setOptions((prev) => ({
          ...prev,
          UniversityName: [
            {
              instName: result?.object?.instName,
              instId: result?.object?.instID,
            },
          ],
        }));

        setSelected((prev) => ({
          ...prev,
          UniversityName: {
            instName: result?.object?.instName,
            instId: result?.object?.instID,
            id: result?.object?.instID,
          },
          salutation: {
            value: result?.object?.salutation,
            id: result?.object?.salutation,
          },
          state: {
            id: result?.object?.stateId,
            value: result?.object?.state,
          },
        }));
      })();
    }
  }, []);


  const handle = async (values, { resetForm }) => {
    setSubmissionLoading(true);
    const data = {
      ...values.formData,
      ...(!showHeader && {
        contactId: Number(modalData?.data?.profId),
      }),
      instID: selected?.UniversityName?.id ?? selected?.UniversityName?.instId,
      deptID: Number(values?.formData?.deptID),
      salutation: selected?.salutation?.value,
      state: options?.state?.filter(
        (item) => item?.id === Number(values?.formData?.state)
      )?.[0]?.label,
      stateId: selected?.state?.id,
      // instituteAddress: values?.formData?.residence
      //   ? selected?.UniversityName?.instituteAddressId
      //   : 0,
    };
    try {
      const result = await ADDCONTACTAPI(data);
      if (result?.status == true) {
        setSubmissionLoading(false);
        toast.success(result?.message);
        resetForm();
        !showHeader && HandleClose && HandleClose();
        !showHeader && dispatch(setIsOpen(false));
      } else {
        setSubmissionLoading(false);
        toast.error(result?.message);
        resetForm();
      }
    } catch (e) {
      setloading(false);
      toast.error(e.message);
    }
  };
  const validationSchema = Yup.object({
    formData: Yup.object({
      instID: Yup.string().required("Institute is required"),
      deptID: Yup.string().required("Department is required"),
      contactType: Yup.string().required("Contact type is required"),
      salutation: Yup.string().required("Salutation is required"),
      firstName: Yup.string().required("First name is required"),
      lastName: Yup.string().required("Last name is required"),
      mobile: Yup.string().required("Mobile number is required"),
      email: Yup.string().required("Email is required"),
    }),
  });

  return (
    <>
      <div className="">
        <Formik
          initialValues={{
            formData: {
              instID: formdata?.instName ?? "",
              deptID: formdata?.deptID ?? "",
              salutation: formdata?.salutation ?? "",
              firstName: formdata?.firstName ?? "",
              lastName: formdata?.lastName ?? "",
              email: formdata?.email ?? "",
              mobile: formdata?.mobile ?? "",
              landline: formdata?.landline ?? "",
              contactType: formdata?.contactType ?? "",
              resident: formdata?.resident ?? "",
              addressLine1: formdata?.addressLine1 ?? "",
              addressLine2: formdata?.addressLine2 ?? "",
              state: String(formdata?.stateId) ?? "",
              city: formdata?.city ?? "",
              pincode: formdata?.pincode ?? "",
              residence: false,
            },
          }}
          onSubmit={handle}
          validationSchema={validationSchema}
          enableReinitialize
        >
          {({ setFieldValue, values, resetForm }) => {
            return (
              <Form className="form_default">
                <Loader loading={loading} />
                {showHeader && (
                  <div>
                    <FormikControl control="SimpleHeading" title={"Contact"} />
                  </div>
                )}
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
                >
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Select Institute/University"}
                      name="formData.instID"
                      options={options?.UniversityName}
                      inputvaluedata={values?.formData?.instID}
                      optionlablename={"instName"}
                      optionlablevalue={"instId"}
                      getselectvalue={setuniversity}
                      onChange={handleChangeAuto}
                      onSelect={(value) => {
                        setSelected((prev) => ({
                          ...prev,
                          UniversityName: value,
                        }));
                      }}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Select  Department"}
                      name="formData.deptID"
                      options={options.Department}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Contact Type"}
                      name="formData.contactType"
                      options={options.contactType}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Salutation"}
                      name="formData.salutation"
                      options={options.salutationOptions}
                      optionsLabelValue={showHeader ? "id" : "value"}
                      isrequired={true}
                      getselectvalue={(value) => {
                        setSelected((prev) => ({
                          ...prev,
                          salutation: value,
                        }));
                      }}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"First Name"}
                      name="formData.firstName"
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Last Name"}
                      name="formData.lastName"
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  {showHeader && (
                    <div className="col-span-2">
                      <FormikControl
                        control="Checkbox"
                        label={
                          "My residence address is the same as my institute address"
                        }
                        onChange={(e) => {
                          setFieldValue(
                            `formData.addressLine1`,
                            e.target.checked
                              ? selected?.UniversityName?.address?.addressLine1
                              : ""
                          );
                          setFieldValue(
                            `formData.addressLine2`,
                            e.target.checked
                              ? selected?.UniversityName?.address?.addressLine2
                              : ""
                          );
                          setFieldValue(
                            `formData.state`,
                            e.target.checked
                              ? String(selected?.UniversityName?.stateId)
                              : ""
                          );
                          setFieldValue(
                            `formData.city`,
                            e.target.checked
                              ? selected?.UniversityName?.address?.city
                              : ""
                          );
                          setFieldValue(
                            `formData.pincode`,
                            e.target.checked
                              ? selected?.UniversityName?.address?.pincode
                              : ""
                          );
                        }}
                        name="formData.residence"
                        isrequired={true}
                      />
                    </div>
                  )}

                  <>
                    <div>
                      <FormikControl
                        control="InputLabel"
                        label={"Address Line 1"}
                        name="formData.addressLine1"
                        type={"text"}
                      />
                    </div>

                    <div>
                      <FormikControl
                        control="InputLabel"
                        label={"Address Line 2"}
                        name="formData.addressLine2"
                        type={"text"}
                      />
                    </div>

                    <div>
                      <FormikControl
                        control="SelectLabel"
                        label={"state"}
                        name="formData.state"
                        options={options.state}
                        getselectvalue={(value) => {
                          setFieldValue(`formData.city`, "");
                          setSelected((prev) => ({
                            ...prev,
                            state: value,
                          }));
                        }}
                      />
                    </div>
                    <div>
                      {/* <FormikControl
                          control="SelectLabel"
                          label={"city"}
                          name="formData.city"
                          options={options.city}
                        /> */}
                      <FormikControl
                        control="CustomInputAutocomplete"
                        label={"City"}
                        name={`formData.city`}
                        optionlablename={"code"}
                        // selectedValue={options?.Department?.filter((item) =>
                        //   formdata?.deptList?.includes(item?.id)
                        // )}
                        inputvaluedata={values?.formData?.city}
                        optionlablevalue={"ID"}
                        options={options?.city}
                        onChange={(data) => handleChangeAutoCity(`city`, data)}
                        onSelect={(value) => {}}
                        isrequired={true}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="InputLabel"
                        label={"pincode"}
                        name="formData.pincode"
                        type={"text"}
                      />
                    </div>

                    <div></div>
                  </>

                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Email"}
                      name="formData.email"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Mobile no."}
                      name="formData.mobile"
                      type={"number"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"LandLine"}
                      name="formData.landline"
                      type={"text"}
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-[1.25rem] gap-4">
                  <div>
                    <Button
                      type="submit"
                      text={showHeader ? "Save" : "Update"}
                      loading={submissionLoading}
                      disabled={submissionLoading}
                    />
                  </div>
                  {!showHeader && (
                    <div>
                      <Button
                        type="button"
                        text="Close"
                        click={() => dispatch(setIsOpen(false))}
                      />
                    </div>
                  )}
                  {showHeader && (
                    <div>
                      <Button
                        type="button"
                        text="Clear"
                        click={() => resetForm()}
                      />
                    </div>
                  )}
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </>
  );
};

export default ActionContact;
