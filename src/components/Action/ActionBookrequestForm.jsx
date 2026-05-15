import React, { useEffect, useState } from "react";
import FormControl from "../Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import * as Yup from "yup";
import {
  getAllStateData,
  GETALLSTATEAPI,
  ADDCITYAPI,
  GETDATA,
  POSTDATA,
} from "../../utils/Services/apifunction";
import {
  ADDREQUESTBOOK,
  GETUSERADDRESS,
  GETUSERCURRENT,
} from "../../utils/Services/apiroutes";
import { Form, Formik } from "formik";
import Loader from "../Common/Loader";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";

const ActionBookrequestForm = () => {
  const location = useLocation();
  const data = location.state;
  const [options, setOptions] = useState({ city: [], state: [] });
  const [selected, setSelected] = useState({ shipOption: true, state: {} });
  const [allData, setAllData] = useState({});
  const [loading, setLoading] = useState(false);
  const fetchAddress = async () => {
    try {
      setLoading(true);
      const result = await GETDATA(GETUSERADDRESS);

      if (result?.res?.status == true) {
        setAllData((prev) => ({
          ...prev,
          address: result?.res?.object ?? [],
        }));
        setSelected((res) => ({
          ...res,

          state: [
            {
              label: result?.res?.object?.state,
              value: result?.res?.object?.state,
            },
          ],
        }));
        setLoading(false);
      } else {
        setLoading(false);
      }
    } catch (err) {
      setLoading(false);
      console.error(err);
    }
  };
  const fetchUser = async () => {
    try {
      setLoading(true);
      const result = await GETDATA(GETUSERCURRENT);

      if (result?.res?.status == true) {
        setAllData((prev) => ({
          ...prev,
          userInfo: result?.res?.object,
        }));
        setLoading(false);
      } else {
        setLoading(false);
      }
    } catch (err) {
      setLoading(false);
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchAddress();
  }, []);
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

  const validationSchema = Yup.object({});
  const handle = async (values) => {
    setLoading(true);
    const data = {
      ...values.formData,
      shipOption:
        selected?.shipOption === true || selected?.shipOption === "true"
          ? 0
          : 1,
    };

    try {
      const result = await POSTDATA(ADDREQUESTBOOK, data);
      if (result?.status == true) {
        toast.success(result?.message);
        setLoading(false);
      } else {
        toast.error(result?.message);
        setLoading(false);
      }
    } catch (err) {
      toast.error(err?.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    setAllData((prev) => ({
      ...prev,
      data: data,
    }));
  }, [data]);

  return (
    <>
      <div className="">
        {loading ? (
          <Loader loading={loading} />
        ) : (
          <Formik
            enableReinitialize={true}
            initialValues={{
              formData: {
                bookID: allData?.data?.bookID,
                title: allData?.data?.title,
                author: allData?.data?.author,
                shipto: ` ${allData?.userInfo?.firstName} ${allData?.userInfo?.lastName}`,
                shipOption: "",
                copiesRequested: allData?.data?.copyRequested,
                contNumber: allData?.userInfo?.contactNumber,
                addId: allData?.address?.addId,
                addressLine1:
                  selected?.shipOption === true
                    ? allData?.address?.addressLine1
                    : "",
                addressLine2:
                  selected?.shipOption === true
                    ? allData?.address?.addressLine2
                    : "",
                city:
                  selected?.shipOption === true ? allData?.address?.city : "",
                state:
                  selected?.shipOption === true ? allData?.address?.state : "",
                pincode:
                  selected?.shipOption === true
                    ? allData?.address?.pincode
                    : "",
              },
            }}
            onSubmit={handle}
            validationSchema={validationSchema}
          >
            {(formik) => (
              <Form className="form_default">
                <Loader loading={loading} />
                <div>
                  <FormControl
                    control="SimpleHeading"
                    title={"Request Book Form"}
                  />
                </div>

                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
                >
                
                  <div>
                    <div>
                      <FormControl control="SubHeading" title={"Ship To"} />
                    </div>
                    <div>
                      <FormControl
                        name="shipOption"
                        value="true"
                        label="My Address"
                        control="Radio"
                        checked={selected?.shipOption}
                        setfield={setSelected}
                      />
                    </div>
                    <div>
                      <FormControl
                        name="shipOption"
                        value="false"
                        label="Other Address"
                        control="Radio"
                        setfield={setSelected}
                      />
                    </div>
                  </div>
                  <div></div>

                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Book Title"}
                      name="formData.title"
                      type={"text"}
                      disabled
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Author"}
                      name="formData.author"
                      type={"text"}
                      disabled
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Copies Available"}
                      name="formData.copiesRequested"
                      type={"text"}
                      disabled
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Copies Requesting"}
                      name="formData.copiesRequested"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Ship To"}
                      name="formData.shipto"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Contact Number"}
                      name="formData.contNumber"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Addrees Line 1"}
                      name="formData.addressLine1"
                      type={"text"}
                      disabled={
                        selected?.shipOption === true ||
                        selected?.shipOption === "true"
                      }
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Addrees Line 2"}
                      name="formData.addressLine2"
                      type={"text"}
                      disabled={
                        selected?.shipOption === true ||
                        selected?.shipOption === "true"
                      }
                    />
                  </div>
                  <div>
                    <FormControl
                      control={
                        selected?.shipOption === true
                          ? "InputLabel"
                          : "SelectLabel"
                      }
                      label={"State"}
                      name="formData.state"
                      options={options}
                      disabled={
                        selected?.shipOption === true ||
                        selected?.shipOption === "true"
                      }
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"City"}
                      name="formData.city"
                      disabled={
                        selected?.shipOption === true ||
                        selected?.shipOption === "true"
                      }
                    />
                  </div>
                  <div>
                    <FormControl
                      control="InputLabel"
                      label={"Pincode"}
                      name="formData.pincode"
                      type={"text"}
                      disabled={
                        selected?.shipOption === true ||
                        selected?.shipOption === "true"
                      }
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-[1.25rem] gap-4">
                  <div>
                    <Button type="submit" text="Save" />
                  </div>
                  <div>
                    <Button type="button" text="Clear" />
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        )}
      </div>
    </>
  );
};

export default ActionBookrequestForm;
