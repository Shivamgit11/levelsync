import React, { useEffect, useState } from "react";
import FormControl from "../Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import * as Yup from "yup";
import {
  getAllStateData,
  GETALLSTATEAPI,
  ADDCITYAPI,
  COMMON_API_GET_FUNCTION,
  COMMON_API_PUT_FUNCTION,
} from "../../utils/Services/apifunction";
import { Form, Formik } from "formik";
import Loader from "../Common/Loader";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {
  GET_PERTICULAR_CITY_BY_ID,
  REJECT_ENTRIES,
} from "../../utils/Services/apiroutes";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";
import {
  getDashboardHq,
  getDashboardHqChannelCity,
} from "../../utils/Store/Dashboard/Dashboardslice";

const CityComponentAction = ({ showHeader = true }) => {
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState();
  const [formdata, setformdata] = useState();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const modalData = useSelector((state) => state.modal.modalData);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const result = await GETALLSTATEAPI();
        if (result?.status == true) {
          const _new_result = result?.object?.map((res) => ({
            id: res?.stateID,
            label: res?.state,
            value: res?.state,
          }));
          setOptions(_new_result);
          setLoading(false);
        } else {
          setLoading(false);
        }
      } catch (err) {
        setLoading(false);
        console.error(err);
      }
    };

    fetch();
  }, []);

  const validationSchema = Yup.object({
    formData: Yup.object({
      state: Yup.string().required("State is required"),
      city: Yup.string().required("City is required"),
    }),
  });
  const handle = async (values, { resetForm }) => {
    setLoading(true);
    const data = {
      city: values?.formData?.city,
      stateID: Number(values?.formData?.state),
      // ...(!showHeader && {
      cityId: modalData?.data?.keyId ?? 0,
      // }),
    };

    try {
      const result = await ADDCITYAPI(data);
      if (result?.status == true) {
        toast.success(result?.message);
        setLoading(false);
      } else {
        toast.error(result?.message);
        setLoading(false);
      }

      if (!showHeader) {
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqChannelCity());
      }
      resetForm();
    } catch (err) {
      toast.error(err?.message);
      setLoading(false);
    }
  };

  const rejectEntries = async (values) => {
    try {
      const result = await COMMON_API_PUT_FUNCTION({
        UrlPath: `${REJECT_ENTRIES}?entityType=City&entityId=${modalData?.data?.keyId} `,
      });

      if (result) {
        toast?.success(result?.res?.message);
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqChannelCity());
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
            UrlPath: GET_PERTICULAR_CITY_BY_ID,
            Type: "param",
            Data: {
              cityId: modalData?.data?.keyId,
            },
            ISRETURNABLE: false,
          });
          setformdata(result?.object);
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
              city: formdata?.cityName ?? "",
              state: formdata?.stateOfCity ?? "",
              ...(modalData?.data?.requestedBy && {
                requestedBy: modalData?.data?.requestedBy ?? "",
              }),
            },
          }}
          onSubmit={handle}
          validationSchema={validationSchema}
          enableReinitialize
        >
          {(formik) => {
            return (
              <Form className="form_default">
                {/* <Loader loading={loading} /> */}
                {showHeader && (
                  <div>
                    <FormControl control="SimpleHeading" title={" City"} />
                  </div>
                )}

                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
                >
                  <div>
                    <FormControl
                      control="SelectLabel"
                      label={"State"}
                      name="formData.state"
                      type={"text"}
                      options={options}
                      getselectvalue={setSelected}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"City"}
                      name="formData.city"
                      type={"text"}
                    />
                  </div>

                  {!showHeader && (
                    <div>
                      <FormControl
                        control="InputLabel"
                        label={"Requested By"}
                        name="formData.requestedBy"
                        // placeholder={`Add course name...`}
                        type={"text"}
                        isrequired={true}
                      />
                    </div>
                  )}
                </div>

                {showHeader ? (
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
                      <Button type="button" text="Clear" />
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end mt-[1.25rem] gap-4">
                    <div>
                      <Button
                        type="submit"
                        text="Approve & Update"
                        loading={loading}
                        disabled={loading}
                      />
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
                        text="Clear"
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

export default CityComponentAction;
