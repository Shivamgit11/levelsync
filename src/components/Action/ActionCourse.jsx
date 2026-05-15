import React, { Fragment, useState } from "react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import {
  AddActionCourse,
  COMMON_API_PUT_FUNCTION,
} from "../../utils/Services/apifunction";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import Loader from "../Common/Loader";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { REJECT_ENTRIES } from "../../utils/Services/apiroutes";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";
import {
  getDashboardHq,
  getDashboardHqCourse,
} from "../../utils/Store/Dashboard/Dashboardslice";

const CourseComponent = ({
  showHeader = true,
  FromBrowse = false,
  IsEdit = false,
}) => {
  const [formdetails, setformdetails] = useState();
  const [loading, setloading] = useState(false);
  const modalData = useSelector((state) => state.modal.modalData);
  const dispatch = useDispatch();
  const validationSchema = Yup.object({
    formData: Yup.object({
      course: Yup.string().required("Course is required"),
      // Add additional validation rules if needed
    }),
  });
  const SaveCourseHandler = async (values, { resetForm }) => {
    try {
      setloading(true);
      const result = await AddActionCourse({
        ...values?.formData,
        ...(!showHeader && {
          courseID: modalData?.data?.keyId ?? modalData?.data?.courseID,
        }),
        ...(IsEdit && {
          code: values?.formData?.code,
        }),
      });
      if (result?.status) {
        toast.success(result?.message ?? "Course added successfully");
        setloading(false);
        resetForm();
        setformdetails();
      }
      if (!showHeader) {
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqCourse());
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.message);
      setformdetails();
      setloading(false);
    }
  };

  const rejectEntries = async (values) => {
    try {
      const result = await COMMON_API_PUT_FUNCTION({
        UrlPath: `${REJECT_ENTRIES}?entityType=Course&entityId=${modalData?.data?.keyId} `,
      });

      if (result) {
        toast?.success(result?.res?.message);
        dispatch(setIsOpen(false));
        dispatch(getDashboardHqCourse());
      }
    } catch (err) {
      toast.error(err?.message);
      console.error(err);
    }
  };

  return (
    <div className="">
      <Formik
        initialValues={{
          formData: {
            course: modalData?.data?.keyName ?? modalData?.data?.course ?? "",
            ...(modalData?.data?.requestedBy && {
              requestedBy: modalData?.data?.requestedBy ?? "",
            }),
            ...(IsEdit && {
              code: "",
            }),
          },
        }}
        onSubmit={SaveCourseHandler}
        validationSchema={validationSchema}
      >
        {({ setFieldValue, values, resetForm }) => {
          return (
            <Form className="form_default">
              {/* <Loader loading={loading} /> */}
              {showHeader && (
                <div>
                  <FormikControl control="SimpleHeading" title={"Course "} />
                </div>
              )}

              <div className={`grid grid-cols-1 lg:grid-cols-2  gap-[1rem]`}>
                <div>
                  <FormikControl
                    control="InputLabel"
                    label={"Course Name"}
                    name="formData.course"
                    // placeholder={`Add course name...`}
                    AutoFocus={true}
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
                {IsEdit && (
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Code"}
                      name="formData.code"
                      // placeholder={`Add course name...`}
                      type={"text"}
                      // isrequired={true}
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
                        text={FromBrowse ? "Save" : "Approve & Update"}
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
  );
};

export default CourseComponent;
