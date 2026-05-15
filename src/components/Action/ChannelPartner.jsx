import React, { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import * as Yup from "yup";
import {
  GETDISTAPI,
  GETDIST2API,
  GETALLREGIONAPI,
  GETSTATEBYSTATEAPI,
  GETSEARCHAPI,
  ADDDISTRIBTORAPI,
  COMMON_API_POST_FUNCTION,
  COMMON_API_GET_FUNCTION,
  COMMON_API_PUT_FUNCTION,
} from "../../utils/Services/apifunction";
import Loader from "../Common/Loader";
import { toast } from "react-toastify";
import {
  GETSEARCH,
  GET_PERTICULAR_DISTRIBUTOR_BY_ID,
  REJECT_ENTRIES,
} from "../../utils/Services/apiroutes";
import { useDispatch, useSelector } from "react-redux";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";
import {
  getDashboardHq,
  getDashboardHqChannelPartner,
} from "../../utils/Store/Dashboard/Dashboardslice";

const ChannelPartner = ({
  showHeader = true,
  isEditable = false,
  HandleEdit,
}) => {
  const [formdetails, setformdetails] = useState();
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const modalData = useSelector((state) => state.modal.modalData);
  const [loading, setloading] = useState(false);
  const dispatch = useDispatch();
  const [options, setOptions] = useState({
    level1: [],
    level2: [],
    Region: [],
    State: [],
    City: [],
  });

  const [selectedRegion, setselectedRegion] = useState("");
  const [selectedState, setselectedState] = useState("");
  const fetchGetLevel1 = async () => {
    setloading(true);
    try {
      const result = await GETDISTAPI();
      if (result?.status == true) {
        const newMajorData = result?.object?.map((item) => ({
          id: item?.kcid,
          label: item?.description,
          value: item?.description,
        }));
        setOptions((prevOptions) => ({
          ...prevOptions,
          ["level1"]: newMajorData,
        }));
        setloading(false);
      }
    } catch (e) {
      setloading(false);
      console.error("Error fetching levels:", e);
    }
  };
  const fetchGetLevel2 = async () => {
    setloading(true);
    try {
      const result = await GETDIST2API();
      if (result?.status == true) {
        setloading(false);
        const newMajorData = result?.object?.map((item) => ({
          id: item?.kcid,
          label: item?.description,
          value: item?.description,
        }));
        setOptions((prevOptions) => ({
          ...prevOptions,
          ["level2"]: newMajorData,
        }));
      }
    } catch (e) {
      setloading(false);
      console.error("Error fetching levels:", e);
    }
  };
  const fetchRegion = async () => {
    setloading(true);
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
        setloading(false);
      }
    } catch (e) {
      setloading(false);
      console.error("Error fetching levels:", e);
    }
  };

  const fetchState = async () => {
    if (!selectedRegion?.id) return;
    setloading(true);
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
        setloading(false);
      }
    } catch (e) {
      setloading(false);
      console.error("Error fetching levels:", e);
    }
  };
  const fetchCity = async () => {
    setloading(true);
    try {
      const data = {
        q: selectedState?.label,
        stateId: selectedState?.id,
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
          ["City"]: newMajorData,
        }));
        setloading(false);
      }
    } catch (e) {
      setloading(false);
      console.error("Error fetching levels:", e);
    }
  };
  useEffect(() => {
    fetchState();
  }, [selectedRegion]);
  // useEffect(() => {
  //   fetchCity();
  // }, [selectedState]);
  useEffect(() => {
    fetchGetLevel1();
    fetchGetLevel2();
    fetchRegion();
  }, []);

  const handle = async (values, { resetForm }) => {
    setloading(true);
    try {
      const result = await ADDDISTRIBTORAPI({
        ...values?.formData,
        distState: String(values?.formData?.distState),
        stateID: selectedState?.stateID ?? selectedState?.stateId,
        ...(!showHeader && {
          distID: modalData?.data?.keyId ?? modalData?.data?.distID,
          distributorAddId: formdetails?.distributorAddId,
        }),
        regionId: selectedRegion?.id,
      });

      if (result.status === true) {
        toast.success(result.message);
        setloading(false);
        resetForm();
      } else {
        toast.error(result.message);
        setloading(false);
      }

      if (!showHeader) {
        dispatch(setIsOpen(false));
        HandleEdit && HandleEdit();
        dispatch(getDashboardHqChannelPartner());
      }
    } catch (e) {
      setloading(false);
      toast.error(e.message);
    }
  };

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
        UrlPath: `${REJECT_ENTRIES}?entityType=Distributor&entityId=${modalData?.data?.keyId} `,
      });

      if (result) {
        toast?.success(result?.res?.message);
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqChannelPartner());
      }
    } catch (err) {
      toast.error(err?.message);
      console.error(err);
    }
  };

  useEffect(() => {
    (async () => {
      if (!showHeader) {
        try {
          const result = await COMMON_API_GET_FUNCTION({
            UrlPath: GET_PERTICULAR_DISTRIBUTOR_BY_ID,
            Type: "param",
            Data: {
              distributorId: modalData?.data?.keyId ?? modalData?.data?.distID,
            },
            ISRETURNABLE: false,
          });
          setformdetails({
            ...result?.object,
            distState: result?.object?.stateID,
          });
          setOptions((prevOptions) => ({
            ...prevOptions,
            ["State"]: result?.object?.stateRegionDtos,
          }));
          setselectedState({ stateID: result?.object?.stateID });
        } catch (err) {
          console.error(err);
        }
      }
    })();
  }, []);
  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const firstValue = selectedMultipleValue[firstKey];
      if (firstValue) {
        const endpoints = {
          distCity: GETSEARCH,
        };

        try {
          const new_data = {
            getThese: "cityaccordingstate",
            q: firstValue,
            stateId: selectedState?.id,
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
  const validationSchema = Yup.object({
    formData: Yup.object({
      contPerson: Yup.string().required("Contact is required"),
      distAddress1: Yup.string().required("Address Line 1 is required"),
      // distAddress2: Yup.string().required("Address Line 2 is required"),
      distCity: Yup.string().required("City is required"),
      distLevel1: Yup.string().required("Channel Partner Level 1 is required"),
      distLevel2: Yup.string().required("Channel Partner Level 2 is required"),
      distPincode: Yup.string().required("Pincode is required"),
      distState: Yup.string().required("State is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      orgName: Yup.string().required("Organisation Name is required"),
      phoneNumber: Yup.string().required("Mobile no. is required"),
      region: Yup.string().required("Region is required"),
      website: Yup.string()
        .url("Invalid website URL")
        .required("Website is required"),
    }),
  });

  return (
    <>
      <div className="">
        <Formik
          initialValues={{
            formData: {
              distLevel1: formdetails?.distLevel1 ?? "",
              distLevel2: formdetails?.distLevel2 ?? "",
              orgName: formdetails?.orgName ?? "",
              contPerson: formdetails?.contPerson ?? "",
              email: formdetails?.email ?? "",
              phoneNumber: formdetails?.phoneNumber ?? "",
              region: formdetails?.regionId ?? "",
              distAddress1: formdetails?.distAddress1 ?? "",
              distAddress2: formdetails?.distAddress2 ?? "",
              distCity: formdetails?.distCity ?? "",
              distState: formdetails?.distState ?? "",
              city: formdetails?.city ?? "",
              distPincode: formdetails?.distPincode ?? "",
              mobileNumber: formdetails?.mobileNumber ?? "",
              website: formdetails?.website ?? "",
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
                    <FormikControl
                      control="SimpleHeading"
                      title={"Channel Partner"}
                    />
                  </div>
                )}

                <div
                  className={`grid lg:grid-cols-${
                    showHeader ? "4" : "2"
                  } md:grid-cols-2 sm:grid-cols-1 gap-[1rem]`}
                >
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Channel Partner Level 1"}
                      name="formData.distLevel1"
                      options={options.level1}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Channel Partner Level 2"}
                      name="formData.distLevel2"
                      options={options.level2}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Organisation Name"}
                      name="formData.orgName"
                      // placeholder={`Add organisation name..`}
                      type={"text"}
                      isrequired={true}
                    />
                  </div>

                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Contact Person"}
                      name="formData.contPerson"
                      // placeholder={`Add mobileNumber person..`}
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Address Line 1"}
                      // placeholder={`Add address 1..`}
                      name="formData.distAddress1"
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Address Line 2"}
                      // placeholder={`Add address 2..`}
                      name="formData.distAddress2"
                      type={"text"}
                      // isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"Region"}
                      name="formData.region"
                      options={options.Region}
                      getselectvalue={setselectedRegion}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"State"}
                      name="formData.distState"
                      options={options.State}
                      getselectvalue={setselectedState}
                      optionLabelName={"stateName"}
                      optionsLabelValue={"stateId"}
                      isrequired={true}
                    />
                  </div>
                  {/* <div>
                    <FormikControl
                      control="SelectLabel"
                      label={"City"}
                      name="formData.distCity"
                      placeholder={`Add city..`}
                      options={options.City}
                    />
                  </div> */}
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"City"}
                      name={`formData.distCity`}
                      optionlablename={"code"}
                      optionlablevalue={"ID"}
                      options={options?.distCity}
                      onChange={(data) => handleChangeAuto(`distCity`, data)}
                      onSelect={(value) => {}}
                      selectedValue={{
                        code: values?.formData?.distCity,
                        id: 1,
                      }}
                      inputvaluedata={values?.formData?.distCity}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Pincode"}
                      // placeholder={`Add pincode..`}
                      name="formData.distPincode"
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Email Address"}
                      name="formData.email"
                      // placeholder={`Add email address..`}
                      type={"email"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Website"}
                      name="formData.website"
                      // placeholder={`Add website..`}
                      type={"url"}
                      isrequired={true}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Contact"}
                      name="formData.mobileNumber"
                      type={"number"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Mobile no."}
                      name="formData.phoneNumber"
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                </div>

                {showHeader ? (
                  <div className="flex justify-end mt-[1.25rem] gap-4">
                    <div>
                      <Button type="submit" text="Submit" />{" "}
                    </div>
                    <div>
                      <Button
                        type="button"
                        text="Clear"
                        click={() => resetForm()}
                      />
                    </div>
                  </div>
                ) : isEditable ? (
                  <div className="flex justify-end mt-[1.25rem] gap-4">
                    {" "}
                    <div>
                      <Button
                        type="submit"
                        text="Edit"
                        // click={rejectEntries}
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
                  <div className="flex justify-end mt-[1.25rem] gap-4">
                    <div>
                      <Button type="submit" text="Approve & Update" />{" "}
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
                )}
              </Form>
            );
          }}
        </Formik>
      </div>
    </>
  );
};

export default ChannelPartner;
