import React, { useEffect, useState } from "react";
import FormControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import * as Yup from "yup";
import { Form, Formik } from "formik";
import Loader from "../../components/Common/Loader";
import { toast } from "react-toastify";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  GETALLSTATE,
  GETALLREGION,
  STATEBYREGION,
  GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
  ADDUSER,
  USERROLE,
  USERCATEGORY,
  GETSRUSERS,
  GETSTATEBYSTATE,
} from "../../utils/Services/apiroutes";
import {
  COMMON_API_POST_FUNCTION,
  POSTDATA,
} from "../../utils/Services/apifunction";
import { useDispatch } from "react-redux";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";

const ActionAddUser = ({ IsNew = true, Data, ParentId, HandleSave }) => {
  const [loading, setLoading] = useState(false);
  const [rsId, setrsId] = useState(0);
  const [...region] = useSearch(GETALLREGION, null, "get");
  const [selectedState, setSelectedState] = useState();
  const [refreshvalue, setRefreshValue] = useState(false);
  const [states, setStateParams, setStateUrl] = useSearch(
    GETALLSTATE,
    null,
    null,
    false
  );
  const [addstates, addsetStateParams, addsetStateUrl] = useSearch(
    GETALLSTATE,
    null,
    null,
    false
  );
  const [...opts] = useSearch(
    GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
    null,
    "post",
    false
  );
  const [...role] = useSearch(USERROLE, null, "get");
  const [...cats] = useSearch(USERCATEGORY, null, "get");
  const [...managers] = useSearch(GETSRUSERS, null, "get");

  const srusers = managers[0];
  const setSrUserParams = managers[1];
  const srUserParams = managers[3];
  const categories = cats[0];
  const roles = role[0];
  const regions = region[0];
  const options = opts[0];
  const setOpionsParams = opts[1];
  const setOptions = opts[7];
  const validationSchema = Yup.object({});
  const dispatch = useDispatch();


  async function handle(values, { resetForm }) {
    setLoading(true);
    try {
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: ADDUSER,
        Type: "body",
        Data: {
          ...values.formData,
          ...(ParentId && {
            userId: ParentId,
          }),
          rsId,
          srUserId: Number(values?.formData?.srUserId),
          userRegionId: Number(values?.formData?.userRegionId),
          // userstate: values?.formData?.userstate?.map((item) => item?.stateId),
          addressStateName: selectedState?.stateName ?? Data?.addressStateName,
          userStateList:
            values?.formData?.userStateList &&
            values?.formData?.userStateList?.map((item) => item?.stateId),
          city: values?.formData?.city?.value,
        },
      });

      if (result) {
        ParentId && dispatch(setIsOpen(false));
        HandleSave && HandleSave();
        toast.success(result?.res.message ?? result?.res?.res.message);
        setLoading(false);
        resetForm();
      }
    } catch (err) {
      toast.error(err);
      setLoading(false);
    }
    // POSTDATA(ADDUSER, {
    //   ...values.formData,
    //   ...(ParentId && {
    //     userId: ParentId,
    //   }),
    //   rsId,
    //   srUserId: Number(values?.formData?.srUserId),
    //   userRegionId: Number(values?.formData?.userRegionId),
    //   // userstate: values?.formData?.userstate?.map((item) => item?.stateId),
    //   addressStateName: selectedState?.stateName ?? Data?.addressStateName,
    //   userStateList: values?.formData?.userStateList?.map(
    //     (item) => item?.stateId
    //   ),
    //   city: values?.formData?.city?.value,
    // })
    //   .then((res) => {
    //     debugger;
    //     ParentId && dispatch(setIsOpen(false));
    //     HandleSave && HandleSave();
    //     toast.success(res.message ?? res?.res.message);
    //     setLoading(false);
    //     resetForm();
    //   })
    //   .catch((err) => {
    //     debugger;
    //     toast.error(err);
    //     setLoading(false);
    //   });
  }

  const handleChangeAuto = (value, name, id) => {
    setOpionsParams({ getThese: name, q: value, stateId: id });
  };

  useEffect(() => {
    if (Data?.addressRegionId) {
      // setStateUrl(STATEBYREGION);
      // setStateParams({ regionId: Data?.addressRegionId });
      setSrUserParams({ ...srUserParams, regId: Data?.addressRegionId });
      addsetStateUrl(STATEBYREGION);
      addsetStateParams({ regionId: Data?.addressRegionId });
    }
    if (Data?.userRegionId) {
      setStateUrl(STATEBYREGION);
      setStateParams({ regionId: Data?.userRegionId });
    }
    if (Data?.roleId) {
      setSrUserParams({
        ...srUserParams,
        roleId: Data?.roleId,
        regId: 0,
      });
      setrsId(Data?.roleId);
    }
  }, [Data]);

  return (
    <>
      <div className="">
        <Formik
          initialValues={{
            formData: {
              addressLine1: Data?.addressLine1 ?? "",
              addressLine2: Data?.addressLine2 ?? "",
              city: Data?.city
                ? { id: Data?.city ?? "", label: Data?.city, value: Data?.city }
                : "",
              contactNumber: Data?.contactNumber ?? "",
              designation: Data?.designation ?? "",
              emailId: Data?.emailId ?? "",
              firstName: Data?.firstName ?? "",
              lastName: Data?.lastName ?? "",
              pincode: Data?.pincode ?? "",
              addressRegionId: Data?.addressRegionId ?? "",
              roleId: Data?.roleId ?? "",
              rsId: 0,
              srUserId: Data?.srUserId ?? "",
              addressStateId: Data?.addressStateId ?? "",
              userStateList: Data?.stateRegionDtos ?? "",
              userCategoryId: 0,
              userCategoryType: Data?.userCategoryType ?? "",
              userRegionId: Data?.userRegionId ?? "",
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
                <div>
                  {IsNew && (
                    <FormControl control="SimpleHeading" title={"Add User"} />
                  )}
                </div>

                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
                >
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"First Name"}
                      name="formData.firstName"
                      type={"text"}
                    />
                  </div>

                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Last Name"}
                      name="formData.lastName"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Designation"}
                      name="formData.designation"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Email Address"}
                      name="formData.emailId"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Address Line 1"}
                      name="formData.addressLine1"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Address Line 2"}
                      name="formData.addressLine2"
                      type={"text"}
                    />
                  </div>

                  <div>
                    <FormControl
                      control="SelectLabel"
                      label={"Region"}
                      name="formData.addressRegionId"
                      options={regions?.map((item) => ({
                        id: item.regionID,
                        label: item.region,
                      }))}
                      onSelect={(val) => {
                        if (val === "Select") {
                          addsetStateUrl(GETALLSTATE);
                          addsetStateParams(null);
                        } else {
                          // setStateUrl(STATEBYREGION);
                          // setStateParams({ regionId: val });
                          // setSrUserParams({ ...srUserParams, regId: val });
                          setSrUserParams({
                            ...srUserParams,
                            regionId: val,
                          });
                          addsetStateUrl(STATEBYREGION);
                          addsetStateParams({
                            ...srUserParams,
                            regionId: val,
                          });
                        }
                      }}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="SelectLabel"
                      label={"State"}
                      name="formData.addressStateId"
                      options={addstates?.map((item) => ({
                        ...item,
                        id: item.stateID,
                        label: item.state,
                      }))}
                      optionLabelName={"stateName"}
                      optionsLabelValue={"stateId"}
                      getselectvalue={setSelectedState}
                      onSelect={() => {
                        setOptions([]);
                      }}
                    />
                  </div>
                  <div>
                    <FormControl
                      label={"City"}
                      name="formData.city"
                      type={"text"}
                      control="CustomInputAutocomplete"
                      options={options?.map((item) => ({
                        id: item?.id,
                        label: item?.code,
                        value: item?.code,
                      }))}
                      inputvaluedata={values?.formData?.city?.value}
                      selectedValue={[values?.formData?.city]}
                      // optionLabelName={"label"}
                      // optionsLabelValue={"id"}
                      ismultipleSelect={true}
                      multiple={false}
                      optionlablename={"label"}
                      optionlablevalue={"id"}
                      onChange={(val) =>
                        handleChangeAuto(
                          val,
                          "cityaccordingstate",
                          values.formData?.addressStateId
                        )
                      }
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Pincode"}
                      name="formData.pincode"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Contact Number"}
                      name="formData.contactNumber"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="SelectLabel"
                      label={"User Role"}
                      name="formData.roleId"
                      options={roles?.map((item) => ({
                        id: item.roleID,
                        label: item.roleType,
                        ...item,
                      }))}
                      getselectvalue={(val) => {
                        setSrUserParams({
                          ...srUserParams,
                          roleId: val.srRoleID,
                          regId: 0,
                        });
                        setrsId(val.srRoleID);
                      }}
                    />
                  </div>

                  <div>
                    <FormControl
                      control="SelectLabel"
                      label={"User Category"}
                      name="formData.userCategoryType"
                      options={categories?.map((item) => ({
                        id: item.userCategoryType,
                        label: item.userCategoryType,
                      }))}
                    />
                  </div>

                  <div>
                    <FormControl
                      control="SelectLabel"
                      label={"Reporting Manager"}
                      name="formData.srUserId"
                      options={srusers?.map((item) => ({
                        id: item.userID,
                        label: item.fullName,
                      }))}
                    />
                  </div>

                  <div>
                    <FormControl
                      control="SelectLabel"
                      label={"User Region"}
                      name="formData.userRegionId"
                      options={regions?.map((item) => ({
                        id: item.regionID,
                        label: item.region,
                      }))}
                      onSelect={(val) => {
                        if (val === "Select") {
                          setStateUrl(GETALLSTATE);
                          setStateParams(null);
                        } else {
                          setStateUrl(STATEBYREGION);
                          setStateParams({ regionId: val });
                          // setSrUserParams({ ...srUserParams, roleId: val });
                        }
                        setRefreshValue(true);
                        setFieldValue(`formData.userStateList`, []);
                      }}
                    />
                  </div>
                  <div>
                    {/* <FormControl
                      control="SelectLabel"
                      label={"User State"}
                      name="formData.isbn"
                    /> */}
                    <FormControl
                      control="CustomInputAutocomplete"
                      label={"User State"}
                      type={"text"}
                      name="formData.userStateList"
                      ismultipleSelect={true}
                      multiple={true}
                      options={values?.formData?.userRegionId ? states : []}
                      selectedValue={values?.formData?.userStateList ?? []}
                      RefreshValue={refreshvalue}
                      optionlablename={"stateName"}
                      optionlablevalue={"stateId"}
                      onChange={() => {
                        setRefreshValue(false);
                      }}
                      // onSelect={() => setOptions([])}
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-[1.25rem] gap-4">
                  <div>
                    <Button type="submit" text="Save" />
                  </div>
                  <div>
                    <Button
                      type="button"
                      text="Clear"
                      click={() => {
                        resetForm();
                        ParentId && dispatch(setIsOpen(false));
                      }}
                    />
                  </div>
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </>
  );
};

export default ActionAddUser;
