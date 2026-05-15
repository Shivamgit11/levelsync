import React, { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import * as Yup from "yup";
import {
  ADDUNIVERSITYAPI,
  GETUNIVERSITYCATEGORYAPI,
  GETUNIVERSITYTYPEAPI,
  GETDEPARTMENTAPI,
  getAutoSuggestDataForAddBook,
  GETALLREGIONAPI,
  GETSEARCHAPI,
  GETSTATEBYSTATEAPI,
  COMMON_API_POST_FUNCTION,
  COMMON_API_GET_FUNCTION,
  COMMON_API_PUT_FUNCTION,
} from "../../utils/Services/apifunction";
import Loader from "../../components/Common/Loader";
import { toast } from "react-toastify";
import {
  GETSEARCH,
  GET_UNIVERSITY_OR_INSTITUTE_BY_ID,
  REJECT_ENTRIES,
} from "../../utils/Services/apiroutes";
import { useDispatch, useSelector } from "react-redux";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";
import {
  getDashboardHq,
  getDashboardHqUniversity,
} from "../../utils/Store/Dashboard/Dashboardslice";
import PredefinedModal from "../Common/Modals/CommonModal/CommonModal2";

const ActionUniversity = ({
  showHeader = true,
  FromBrowse = false,
  HandleSave,
}) => {
  const [loading, setLoading] = useState(false);
  const [selectedRegion, setselectedRegion] = useState("");
  const [selectedState, setselectedState] = useState("");
  const [formdata, setformdata] = useState({});
  const [isaddressChecked, setIsAddressChecked] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState();
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const modalData = useSelector((state) => state.modal.modalData);
  const dispatch = useDispatch();
  const [options, setOptions] = useState({
    University: [],
    Type: [],
    Department: [],
    Region: [],
    State: [],
    city: [],
  });

  const schema = Yup.object().shape({
    formData: Yup.object().shape({
      instName: Yup.string().required("University is required"),
      instCatID: Yup.string().required("University Type is required"),
      instTypeID: Yup.string().required("University Category is required"),
      email: Yup.string().required("Email is required"),
      deptList: Yup.array().required("Department is required"),
      instAddress1: Yup.string().required("Address is required"),
      // instAddress2: Yup.string().required("Address is required"),
      RegionId: Yup.string().required("Region is required"),
      stateID: Yup.string().required("State is required"),
      instCity: Yup.string().required("City is required"),
      instPincode: Yup.string().required("Pincode is required"),
      website: Yup.string().required("Website is required"),
      contact: Yup.string().required("Contact is required"),
      enrollment: Yup.number()
        .required("Enrollment is required")
        .moreThan(
          Yup.ref("potential"),
          "Enrollment must be greater than potential"
        ),
      potential: Yup.string().required("Potential is required"),
      totalRevenue: Yup.string().required("Revenue is required"),
    }),
  });

  const handle = async (values, { resetForm }) => {
    const { RegionId, ...restFormData } = values?.formData || {};

    // Prepare the data object
    const data = {
      ...restFormData, // Spread the rest of the properties from formData
      deptList: selectedDepartment?.map((item) => Number(item?.id)),
      instType: 1,
      instTypeID: Number(values?.formData?.instTypeID), //instCatID
      stateID: Number(values?.formData?.stateID),
      totalRevenue: Number(values?.formData?.totalRevenue),
      potential: Number(values?.formData?.potential),
      instCatID: Number(values?.formData?.instCatID),
      instState: selectedState?.stateId,
      ...(!showHeader && {
        univInstId: modalData?.data?.keyId ?? modalData?.data?.instID,
        instAddId: formdata?.instAddId,
      }),
      ...(!showHeader && {
        addressUpdation: isaddressChecked,
      }),
    };
    setLoading(true);
    try {
      const result = await ADDUNIVERSITYAPI(data);
      if (result.status == true) {
        setLoading(false);
        toast.success(result.message);
        HandleSave && HandleSave();
      } else {
        setLoading(false);
        toast.error(result.message);
      }
      resetForm();
      if (!showHeader) {
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqUniversity());
      }
    } catch (error) {
      setLoading(false);
      toast.error(error.message || error);
      console.error("Error adding book:", error);
    }
  };

  const rejectEntries = async (values) => {
    try {
      const result = await COMMON_API_PUT_FUNCTION({
        UrlPath: `${REJECT_ENTRIES}?entityType=Institute&entityId=${modalData?.data?.keyId} `,
      });
      if (result) {
        toast?.success(result?.res?.message);
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqUniversity());
      }
    } catch (err) {
      toast.error(err?.message);
      console.error(err);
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
            stateId: selectedState?.stateId,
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

  const handleChangeAuto = async (data) => {
    if (data?.target?.value) {
      const new_data = { getThese: data?.target?.name, q: data?.target?.value };
      try {
        const result = await getAutoSuggestDataForAddBook(new_data);

        if (result?.status === true) {
          const newMajorData = result?.object?.map((item) => ({
            id: item?.id,
            label: item?.code,
            value: item?.code,
          }));
          setOptions((prevOptions) => ({
            ...prevOptions,
            [data.target.name]: newMajorData,
          }));
        } else {
          setOptions((prevOptions) => ({
            ...prevOptions,
            [data.target.name]: [], // Reset only the relevant options array
          }));
        }
      } catch (error) {
        console.error("Error fetching autocomplete data:", error);
        setOptions((prevOptions) => ({
          ...prevOptions,
          [data.target.name]: [], // Reset only the relevant options array
        }));
      }
    }
  };

  const fetchUniversity = async () => {
    const data = "univ_type";
    const result = await GETUNIVERSITYCATEGORYAPI(data);
    if (result?.status === true) {
      const newMajorData = result?.object?.map((item) => ({
        id: item?.kcid,
        label: item?.code,
        value: item?.code,
      }));
      setOptions((prev) => ({
        ...prev,
        ["University"]: newMajorData,
      }));
    }
  };

  const fetchInstitute = async () => {
    const data = "inst_cat";
    const result = await GETUNIVERSITYTYPEAPI(data);

    if (result?.status === true) {
      const newMajorData = result?.object?.map((item) => ({
        id: item?.kcid,
        label: item?.code,
        value: item?.code,
      }));
      setOptions((prev) => ({
        ...prev,
        ["Type"]: newMajorData,
      }));
    }
  };

  const fetchDepartment = async () => {
    try {
      const result = await GETDEPARTMENTAPI();
      if (result?.status === true) {
        const newMajorData = result?.object?.map((item) => ({
          id: item?.deptID,
          label: item?.deptName,
          value: item?.deptName,
        }));
        setOptions((prev) => ({
          ...prev,
          ["Department"]: newMajorData,
        }));
      }
    } catch (error) {
      console.error("Error fetching department data:", error);
    }
  };
  const fetchRegion = async () => {
    setLoading(true);
    try {
      const result = await GETALLREGIONAPI();
      if (result?.status == true) {
        const newMajorData = result?.object?.map((item) => ({
          id: item?.regionID,
          label: item?.region,
          value: item?.region,
        }));
        setOptions((prevOptions) => ({
          ...prevOptions,
          ["Region"]: newMajorData,
        }));
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
      console.error("Error fetching levels:", e);
    }
  };

  const fetchState = async () => {
    setLoading(true);
    try {
      const result = await GETSTATEBYSTATEAPI(selectedRegion?.id);
      if (result?.status == true) {
        setOptions((prevOptions) => ({
          ...prevOptions,
          ["State"]: result?.object,
        }));
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
      console.error("Error fetching levels:", e);
    }
  };
  const fetchCity = async () => {
    if (selectedState?.length > 0) {
      setLoading(true);
      try {
        const data = {
          q: "",
          stateId: selectedState,
          getThese: "cityaccordingstate",
        };
        const result = await GETSEARCHAPI(data);
        if (result?.status == true) {
          const newMajorData = result?.object?.map((item) => ({
            id: item?.stateID,
            label: item?.state,
            value: item?.state,
          }));
          setOptions((prevOptions) => ({
            ...prevOptions,
            ["city"]: newMajorData,
          }));
          setLoading(false);
        }
      } catch (e) {
        setLoading(false);
        console.error("Error fetching levels:", e);
      }
    }
  };
  useEffect(() => {
    if (selectedRegion?.id) {
      fetchState();
    }
  }, [selectedRegion]);
  useEffect(() => {
    if (selectedState?.length > 0) {
      fetchCity();
    }
  }, [selectedState]);

  useEffect(() => {
    (async () => {
      if (!showHeader) {
        try {
          const result = await COMMON_API_GET_FUNCTION({
            UrlPath: GET_UNIVERSITY_OR_INSTITUTE_BY_ID,
            Type: "param",
            Data: {
              instituteId: modalData?.data?.keyId ?? modalData?.data?.instID,
              type: 1,
            },
            ISRETURNABLE: false,
          });
          setformdata({
            ...result?.object,
            RegionId: String(result?.object?.regionId),
          });
          setSelectedDepartment(
            result?.object?.deptList?.map((item) => ({
              id: item,
              value: item,
            }))
          );

          handleChangeAutoCity(`city`, result?.object?.instCity);
          setselectedState({ stateId: result?.object?.stateID });
          setOptions((prevOptions) => ({
            ...prevOptions,
            ["State"]: result?.object?.stateRegionDtos,
          }));
        } catch (err) {
          console.error(err);
        }
      }
    })();
  }, []);

  useEffect(() => {
    fetchUniversity();
    fetchInstitute();
    fetchDepartment();
    fetchRegion();
  }, []);

  return (
    <>
      <div className="">
        <Formik
          initialValues={{
            formData: {
              univID: 0,
              instName: formdata?.instName ?? "",
              instTypeID: formdata?.instTypeID
                ? String(formdata?.instTypeID)
                : "",
              city: "",
              instCatID: formdata?.instCatID ? String(formdata?.instCatID) : "",
              instType: "",
              instAddress1: formdata?.instAddress1 ?? "",
              instAddress2: formdata?.instAddress2 ?? "",
              stateID: formdata?.stateID ?? "",
              instCity: formdata?.instCity ?? "",
              mobile: formdata?.mobile ?? "",
              instPincode: formdata?.instPincode ?? "",
              email: formdata?.email ?? "",
              website: formdata?.website ?? "",
              contact: formdata?.contact ?? "",
              deptList: formdata?.deptList ?? "",
              enrollment: formdata?.enrollment ?? "",
              potential: formdata?.potential ?? "",
              totalRevenue: formdata?.totalRevenue ?? "",
              RegionId: formdata?.RegionId ?? "",
            },
          }}
          onSubmit={handle}
          validationSchema={schema}
          enableReinitialize
        >
          {({ setFieldValue, values, resetForm }) => {
            return (
              <Form className="form_default">
                <Loader loading={loading} />
                {showHeader && (
                  <div>
                    <FormikControl
                      control="SimpleHeading"
                      title={"University"}
                    />
                  </div>
                )}

                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
                >
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"University Name"}
                      name="formData.instName"
                      type={"text"}
                      AutoFocus={true}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"University Type"}
                      name="formData.instTypeID"
                      options={options.University}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"University Category"}
                      name="formData.instCatID" //
                      options={options.Type}
                      isrequired={true}
                    />
                  </div>

                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Select Department"}
                      name="formData.deptList"
                      options={options.Department}
                      selectedValue={options?.Department?.filter((item) =>
                        formdata?.deptList?.includes(item?.id)
                      )}
                      isrequired={true}
                      inputvaluedata={options?.Department?.filter((item) =>
                        formdata?.deptList?.includes(item?.id)
                      )
                        ?.map((item) => item?.label)
                        ?.join(", ")}
                      optionlablename={"label"}
                      optionlablevalue={"id"}
                      multiple={true}
                      onSelect={setSelectedDepartment}
                    />
                  </div>
                  {!showHeader && (
                    <div className="col-span-2">
                      {" "}
                      <div className="flex gap-2">
                        <input
                          type="checkbox"
                          checked={isaddressChecked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setOpenModal(true);
                            } else {
                              setIsAddressChecked(e.target.checked);
                            }
                          }}
                        />
                        <label> Change Address</label>
                      </div>
                    </div>
                  )}
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Address Line 1"}
                      name="formData.instAddress1"
                      disabled={!showHeader && !isaddressChecked}
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Address Line 2"}
                      name="formData.instAddress2"
                      disabled={!showHeader && !isaddressChecked}
                      type={"text"}
                      // isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Region"}
                      name="formData.RegionId"
                      options={options.Region}
                      getselectvalue={setselectedRegion}
                      disabled={!showHeader && !isaddressChecked}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"State"}
                      name="formData.stateID"
                      options={options.State}
                      getselectvalue={setselectedState}
                      optionLabelName={"stateName"}
                      optionsLabelValue={"stateId"}
                      disabled={!showHeader && !isaddressChecked}
                      isrequired={true}
                    />
                  </div>

                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"City"}
                      name={`formData.instCity`}
                      optionlablename={"code"}
                      optionlablevalue={"ID"}
                      options={options?.city}
                      onChange={(data) => handleChangeAutoCity(`city`, data)}
                      onSelect={(value) => {}}
                      disabled={!showHeader && !isaddressChecked}
                      isrequired={true}
                      selectedValue={{
                        code: values?.formData?.instCity,
                        id: 1,
                      }}
                      inputvaluedata={values?.formData?.instCity}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      disabled={!showHeader && !isaddressChecked}
                      label={"Pincode"}
                      name="formData.instPincode"
                      type={"text"}
                    />
                  </div>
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
                      label={"Website"}
                      name="formData.website"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Contact"}
                      name="formData.contact"
                      type={"number"}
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
                      label={"Enrollment"}
                      name="formData.enrollment"
                      type={"number"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Potential"}
                      name="formData.potential"
                      type={"number"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Revenue"}
                      name="formData.totalRevenue"
                      type={"number"}
                    />
                  </div>
                </div>

                {showHeader ? (
                  <div className="flex justify-end mt-[1.25rem] gap-4">
                    <div>
                      <Button type="submit" text="Save" />
                    </div>
                    <div>
                      <Button
                        type="button"
                        text="Clear"
                        click={() => resetForm()}
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    {!FromBrowse ? (
                      <div className="flex justify-end mt-[1rem] gap-4">
                        <div>
                          <Button type="submit" text="Approve & Update" />
                        </div>
                        <div>
                          <Button
                            type="button"
                            text="Reject"
                            click={rejectEntries}
                          />
                        </div>
                        <div>
                          <Button
                            type="button"
                            text="Cancel"
                            click={() => {
                              dispatch(setIsOpen(false));
                            }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-end mt-[1rem] gap-4">
                        <div>
                          <Button type="submit" text="Save" />
                        </div>

                        <div>
                          <Button
                            type="button"
                            text="Cancel"
                            click={() => {
                              dispatch(setIsOpen(false));
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </Form>
            );
          }}
        </Formik>
        {openModal && (
          <PredefinedModal
            OPENPOPUP={openModal}
            Header={"Want to Update Your Address"}
            MAXWIDTH={600}
            CONTENT={
              <div>
                <h3>
                  If you change your address, your Professor Address will also
                  be updated accordingly.
                </h3>
                <div className="flex justify-end gap-2 mt-2">
                  <div>
                    <Button
                      type="button"
                      text="Change"
                      click={() => {
                        setIsAddressChecked(true);
                        setOpenModal(false);
                      }}
                    />
                  </div>
                  <div>
                    <Button
                      type="button"
                      text="Close"
                      click={() => {
                        setOpenModal(false);
                      }}
                    />
                  </div>
                </div>
              </div>
            }
            HANDLECLSOEPOPUP={() => {
              setOpenModal(false);
            }}
            HandleClosePopup={() => {
              setOpenModal(false);
            }}
          />
        )}
      </div>
    </>
  );
};

export default ActionUniversity;
