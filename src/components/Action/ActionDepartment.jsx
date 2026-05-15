import React, { useState } from "react";
import { Formik, Form } from "formik";
import FormikControl from "../../components/Common/Controls/FormControl";
import {
  AddDepartment,
  COMMON_API_PUT_FUNCTION,
} from "../../utils/Services/apifunction";
import Button from "../../components/Common/Buttons/Default";
import Loader from "../Common/Loader";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { REJECT_ENTRIES } from "../../utils/Services/apiroutes";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";
import { getDashboardHqChannelDepartment } from "../../utils/Store/Dashboard/Dashboardslice";

const ActionDepartMent = ({ showHeader = true, FromBrowse = false }) => {
  const [loading, setloading] = useState(false);
  const validationSchema = Yup.object({
    formData: Yup.object({
      deptName: Yup.string().required("Department is required"),
    }),
  });
  const modalData = useSelector((state) => state.modal.modalData);
  const dispatch = useDispatch();

  const SaveDepartMent = async (values, { resetForm }) => {
    try {
      const result = await AddDepartment({
        ...values?.formData,
        ...(!showHeader && {
          deptId: modalData?.data?.keyId ?? modalData?.data?.deptID,
        }),
      });
      if (result?.status == true) {
        toast.success(result?.message);
        resetForm();
        setloading(false);
      } else {
        toast.error(result?.message);
        setloading(false);
      }

      if (!showHeader) {
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqChannelDepartment());
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.message);
    }
  };

  const rejectEntries = async (values) => {
    try {
      const result = await COMMON_API_PUT_FUNCTION({
        UrlPath: `${REJECT_ENTRIES}?entityType=Department&entityId=${modalData?.data?.keyId} `,
      });

      if (result) {
        toast?.success(result?.res?.message);
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqChannelDepartment());
      }
    } catch (err) {
      toast.error(err?.message);
      console.error(err);
    }
  };
  return (
    <>
      <div className="">
        <Formik
          initialValues={{
            formData: {
              deptName:
                modalData?.data?.keyName ?? modalData?.data?.deptName ?? "",
              ...(modalData?.data?.requestedBy && {
                requestedBy: modalData?.data?.requestedBy ?? "",
              }),
            },
          }}
          onSubmit={SaveDepartMent}
          validationSchema={validationSchema}
        >
          {({ setFieldValue, Formik, resetForm }) => {
            return (
              <Form className="form_default">
                {/* <Loader loading={loading} /> */}
                {showHeader && (
                  <div>
                    <FormikControl
                      control="SimpleHeading"
                      title={"Department "}
                    />
                  </div>
                )}

                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
                >
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Department Name "}
                      name="formData.deptName"
                      // placeholder={`Add department..`}
                      type={"text"}
                      isrequired={true}
                    />
                  </div>
                  {!showHeader && !FromBrowse && (
                    <div>
                      <FormikControl
                        control="InputLabel"
                        label={"Requested By"}
                        name="formData.requestedBy"
                        // placeholder={`Add course name...`}
                        type={"text"}
                        isrequired={true}
                      />
                    </div>
                  )}
                  {showHeader ? (
                    <div
                      className={`flex ${!showHeader && "col-span-2"} justify-${
                        showHeader ? "start" : "end"
                      } mt-[1.7rem] gap-4`}
                    >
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
                  ) : (
                    <div
                      className={`flex ${!showHeader && "col-span-2"} justify-${
                        showHeader ? "start" : "end"
                      } mt-[1.7rem] gap-4`}
                    >
                      <div>
                        <Button
                          type="submit"
                          text={!FromBrowse ? "Approve & Update" : "Save"}
                          loading={loading}
                          disabled={loading}
                        />
                      </div>
                      {!FromBrowse && (
                        <div>
                          <Button
                            type="button"
                            text="Reject"
                            click={rejectEntries}
                          />
                        </div>
                      )}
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
              </Form>
            );
          }}
        </Formik>
      </div>
    </>
  );
};

export default ActionDepartMent;
