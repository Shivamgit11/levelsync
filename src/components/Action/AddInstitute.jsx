import React, { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import * as Yup from "yup";
import {
  ADDINSTITUTEAPI,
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
import {
  setIsOpen,
  setModalBody,
  setModalData,
} from "../../utils/Store/Modal/ModalSlice";
import {
  getDashboardHq,
  getDashboardHqInstitute,
} from "../../utils/Store/Dashboard/Dashboardslice";
import PredefinedModal from "../Common/Modals/CommonModal/CommonModal2";

const ActionUniversity = ({ showHeader = true, FromBrowse = false }) => {
  const [loading, setLoading] = useState(false);
  const [searchuniversity, setsearchuniversity] = useState("");
  const [selectedRegion, setselectedRegion] = useState("");
  const [isaddressChecked, setIsAddressChecked] = useState(false);
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const [selectedState, setselectedState] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [formdata, setformdata] = useState({});
  const modalData = useSelector((state) => state.modal.modalData);
  const dispatch = useDispatch();
  const [selectedDepartment, setSelectedDepartment] = useState();
  const [options, setOptions] = useState({
    UniversityName: [],
    University: [],
    Type: [],
    Department: [],
    Region: [],
    State: [],
    City: [],
  });
  const [selected, setSelected] = useState({
    UniversityName: "",
  });

  const schema = Yup.object().shape({
    formData: Yup.object().shape({
      contact: Yup.string().required("Contact is required"),
      deptList: Yup.array().required("Department is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      regionId: Yup.string().required("Region is required"),
      stateID: Yup.string().required("State is required"),
      instCity: Yup.string().required("City is required"),
      enrollment: Yup.number()
        .required("Enrollment is required")
        .moreThan(
          Yup.ref("potential"),
          "Enrollment must be greater than potential"
        ),
      instAddress1: Yup.string().required("Address Line 1 is required"),
      instAddress2: Yup.string().required("Address Line 2 is required"),
      instCatID: Yup.string().required("Institute Category is required"),
      instCity: Yup.string().required("City is required"),
      instName: Yup.string().required("Institute Name is required"),
      instPincode: Yup.string().required("Pincode is required"),
      instTypeID: Yup.string().required("Institute Type is required"),
      // mobile: Yup.string().required("Mobile no. is required"),
      potential: Yup.string().required("Potential is required"),
      website: Yup.string().url("Invalid URL").required("Website is required"),
      totalRevenue: Yup.string().required("Revenue is required"),
      univID: Yup.string().required("University is required"),
    }),
  });

  const handle = async (values, { resetForm }) => {
    const { RegionId, ...restFormData } = values?.formData || {};

    const data = {
      ...restFormData,
      deptList: selectedDepartment?.map((item) => Number(item?.id)),
      instType: 2,
      instTypeID: Number(values?.formData?.instTypeID), //instType
      stateID: Number(values?.formData?.stateID),
      totalRevenue: Number(values?.formData?.totalRevenue),
      potential: Number(values?.formData?.potential),
      instCatID: Number(values?.formData?.instCatID),
      regionId: Number(values?.formData?.regionId),
      instState: selectedState?.stateName ?? selectedState?.stateName,
      univID: searchuniversity.instId,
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
      const result = await ADDINSTITUTEAPI(data);
      if (result.status == true) {
        setLoading(false);
        toast.success(result.message);
        resetForm();
      } else {
        setLoading(false);
        toast.error(result.message);
      }
      if (!showHeader) {
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqInstitute());
      }
    } catch (error) {
      setLoading(false);
      toast.error(error.message || error);
      console.error("Error adding book:", error);
    }
  };

  const fetchUniversities = async () => {
    setLoading(true);
    try {
      const data = {
        q: "",
        getThese: "univAndInst",
      };
      const result = await GETSEARCHAPI(data);
      if (result?.status == true) {
        const newMajorData = result?.object?.map((item) => ({
          ...item,
          id: item?.stateID,
          label: item?.state,
          value: item?.state,
        }));
        setOptions((prevOptions) => ({
          ...prevOptions,
          ["City"]: newMajorData,
        }));
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
      console.error("Error fetching levels:", e);
    }
  };

  const fetchUniversity = async () => {
    const data = "inst_type";
    const result = await GETUNIVERSITYCATEGORYAPI(data);
    if (result?.status === true) {
      const newMajorData = result?.object?.map((item) => ({
        ...item,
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
        ...item,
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
          ...item,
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
          ...item,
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
    if (!selectedRegion?.id) return;
    setLoading(true);
    try {
      const result = await GETSTATEBYSTATEAPI(selectedRegion?.id);
      if (result?.status == true) {
        const newMajorData = result?.object?.map((item) => ({
          ...item,
          id: item?.stateId,
          label: item?.stateName,
          value: item?.stateName,
        }));
        setOptions((prevOptions) => ({
          ...prevOptions,
          ["State"]: newMajorData,
        }));
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
      console.error("Error fetching levels:", e);
    }
  };
  const fetchCity = async (selectedState) => {
    if (!selectedState) return;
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
          ...item,
          id: item?.stateID,
          label: item?.state,
          value: item?.state,
        }));
        setOptions((prevOptions) => ({
          ...prevOptions,
          ["City"]: newMajorData,
        }));
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
      console.error("Error fetching levels:", e);
    }
  };
  useEffect(() => {
    fetchState();
  }, [selectedRegion]);
  useEffect(() => {
    fetchCity(selectedState);
  }, [selectedState]);
  useEffect(() => {
    fetchUniversity();
    fetchInstitute();
    fetchDepartment();
    fetchRegion();
  }, []);
  const handleChangeAuto = async (data, name) => {
    if (name?.length >= 3) {
      setselectedMultipleValue((prev) => ({
        [data]: name,
      }));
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
        dispatch(getDashboardHqInstitute());
      }
    } catch (err) {
      toast.error(err?.message);
      console.error(err);
    }
  };

  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const firstValue = selectedMultipleValue[firstKey];
      if (firstValue) {
        const endpoints = {
          UniversityName: GETSEARCH,
          City: GETSEARCH,
        };

        try {
          const new_data = {
            UniversityName: { getThese: "univ", q: firstValue },
            City: {
              getThese: "cityaccordingstate",
              q: firstValue,
              stateId: selectedState?.id,
            },
          };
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
      if (!showHeader) {
        try {
          const result = await COMMON_API_GET_FUNCTION({
            UrlPath: GET_UNIVERSITY_OR_INSTITUTE_BY_ID,
            Type: "param",
            Data: {
              instituteId: modalData?.data?.keyId ?? modalData?.data?.instID,
              type: 2,
            },
            ISRETURNABLE: false,
          });
          setformdata(result?.object);
          setselectedState({ stateID: result?.object?.stateID });
          setSelectedDepartment(
            result?.object?.deptList?.map((item) => ({
              id: item,
              value: item,
            }))
          );
          setsearchuniversity({
            instId: result?.object?.univID,
            instName: result?.object?.univName ?? "University",
          });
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

  return (
    <>
      <div className="">
        <Formik
          initialValues={{
            formData: {
              univID: formdata?.univID ?? "",
              instName: formdata?.instName ?? "",

              instTypeID: formdata?.instTypeID
                ? String(formdata?.instTypeID)
                : "",
              instCatID: formdata?.instCatID ?? "",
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
              regionId: formdata?.regionId ?? "",
            },
          }}
          onSubmit={handle}
          validationSchema={schema}
          enableReinitialize
        >
          {/* {(formik) => { */}
          {({ setFieldValue, values, resetForm }) => {
            return (
              <Form className="form_default">
                <Loader loading={loading} />
                {showHeader && (
                  <div>
                    <FormikControl
                      control="SimpleHeading"
                      title={"Institute"}
                    />
                  </div>
                )}

                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
                >
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"University"}
                      name={`formData.univID`}
                      optionlablename={"instName"}
                      optionlablevalue={"instId"}
                      AutoFocus={true}
                      options={options?.UniversityName}
                      onChange={(data) =>
                        handleChangeAuto(`UniversityName`, data)
                      }
                      selectedValue={{
                        instName: values?.formData?.univID,
                        instId: 1,
                      }}
                      inputvaluedata={searchuniversity?.instName}
                      onSelect={(value) => {
                        setsearchuniversity(value);
                        // setFieldValue(univID, value?.instName);
                      }}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Institute Name"}
                      name="formData.instName"
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Institute Type"}
                      name="formData.instTypeID"
                      options={options.University}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Institute Category"}
                      name="formData.instCatID"
                      options={options.Type}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    {/* <FormikControl
                      control="SelectLabel"
                      label={"Select  Department"}
                      name="formData.deptList"
                      options={options.Department}
                      isrequired={true}
                    /> */}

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
                      type={"text"}
                      disabled={!showHeader && !isaddressChecked}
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
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Region"}
                      name="formData.regionId"
                      options={options.Region}
                      disabled={!showHeader && !isaddressChecked}
                      getselectvalue={setselectedRegion}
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
                      disabled={!showHeader && !isaddressChecked}
                      optionsLabelValue={"stateId"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"City"}
                      name="formData.instCity"
                      disabled={!showHeader && !isaddressChecked}
                      optionlablename={"code"}
                      optionlablevalue={"ID"}
                      options={options?.City}
                      onChange={(data) => handleChangeAuto(`City`, data)}
                      onSelect={(value) => {}}
                      selectedValue={{
                        code: values?.formData?.instCity,
                        id: 1,
                      }}
                      inputvaluedata={values?.formData?.instCity}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Pincode"}
                      disabled={!showHeader && !isaddressChecked}
                      name="formData.instPincode"
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Email"}
                      name="formData.email"
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Website"}
                      name="formData.website"
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Contact"}
                      name="formData.contact"
                      type={"number"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Mobile no."}
                      name="formData.mobile"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Enrollment"}
                      name="formData.enrollment"
                      type={"number"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Potential"}
                      name="formData.potential"
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Revenue"}
                      name="formData.totalRevenue"
                      isrequired={true}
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
