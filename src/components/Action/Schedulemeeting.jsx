import React, { Fragment, useEffect, useRef, useState } from "react";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import { COMMON_API_POST_FUNCTION } from "../../utils/Services/apifunction";
import {
  ADD_SCHEDULE_MEETING,
  GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
} from "../../utils/Services/apiroutes";
import { Formik, Form, ErrorMessage, FieldArray } from "formik";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDateTimePicker } from "@mui/x-date-pickers/DesktopDateTimePicker";
import moment from "moment";
import * as Yup from "yup";
import TextError from "../Common/Controls/Errors";
import ClearIcon from "@mui/icons-material/Clear";

const ScheduleMeeting = () => {
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const [loading, setloading] = useState(false);
  const [hoveredtitle, sethoveredtitle] = useState();
  const [options, setOptions] = useState({
    UniversityName1: [],
    UniversityName2: [],
    UniversityName3: [],
    UniversityName4: [],
    UniversityName5: [],
    UniversityName6: [],
  });
  const [selected, setSelected] = useState({ UniversityName1: [] });
  const formikRef = useRef(null);

  const handleChangeAuto = async (data, name) => {
    if (name?.length >= 3) {
      setselectedMultipleValue((prev) => ({
        [data]: name,
      }));
    }
  };

  const handelSubmit = async (value) => {
    let proffessorsid = Object.entries(selected).map(([key, value]) => {
      return value?.profId;
    });
    let instituteid = Object.entries(selected).map(([key, value]) => {
      return value?.instId;
    });
    let departmentid = Object.entries(selected).map(([key, value]) => {
      return value?.deptId;
    });
    let planneddata = value?.formData?.map(
      (item) => `${moment(item?.date).format("YYYY-MM-DD HH:mm:ss")}`
    );
    let notesdata = value?.formData?.map((item) => item?.note);

    try {
      setloading(true);
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: ADD_SCHEDULE_MEETING,
        Type: "body",
        Data: {
          plannedProf: proffessorsid,
          plannedInst: instituteid,
          plannedDept: departmentid,
          plannedDate: planneddata,
          note: notesdata,
          assignedTo: 0,
        },
      });

      if (result) {
        setloading(false);

        toast.success(result?.message);
        setSelected({
          UniversityName1: [],
        });
        if (formikRef.current) {
          formikRef.current.resetForm();
        }
      }
    } catch (err) {
      setloading(false);

      console.error(err);
    }
  };
  const schema = Yup.object().shape({
    formData: Yup.array().of(
      Yup.object().shape({
        instID: Yup.number()
          .required("Professor  is required")
          .min(1, "Professor  is Required"),
        institutename: Yup.string().required("Institute  is required"),
        department: Yup.string().required("Department is required"),
        note: Yup.string().required("Note is required"),
        date: Yup.date()
          .nullable()
          .required("Date is required")
          .min(new Date(), "Date cannot be in the past"),
      })
    ),
  });

  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const firstValue = selectedMultipleValue[firstKey];
      if (firstKey === "designation") return;
      if (firstValue) {
        const endpoints = {
          UniversityName1: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
          UniversityName2: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
          UniversityName3: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
          UniversityName4: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
          UniversityName5: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
          UniversityName6: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
        };

        try {
          const new_data = { getThese: "profAsperseacrh", q: firstValue };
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

  return (
    <Fragment>
      <div className="">
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Schedule Meeting
        </h1>
        <Formik
          innerRef={formikRef}
          initialValues={{
            formData: [
              {
                instID: 0,
                institutename: "",
                department: "",
                note: "",
                date: moment(new Date()).format("YYYY-MM-DDTHH:mm"),
              },
            ],
          }}
          validationSchema={schema}
          onSubmit={handelSubmit}
          // enableReinitialize
        >
          {({ setFieldValue, values, errors }) => (
            <Form className="form_default">
              <FieldArray name="formData">
                {({ push, remove }) => (
                  <div>
                    {values?.formData?.map((data, index) => (
                      <div
                        className={`grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 gap-[1rem] relative ${
                          index > 0 && "border-t-4 mt-4"
                        }`}
                        key={index}
                        onMouseOut={() => {
                          sethoveredtitle();
                        }}
                        onMouseOver={() => {
                          sethoveredtitle(index);
                        }}
                      >
                        <div className="">
                          <FormikControl
                            control="CustomInputAutocomplete"
                            label={"Professor Name"}
                            name={`formData[${index}].instID`}
                            placeholdervalue={"Search Professor Name"}
                            optionlablename={"profName"}
                            optionlablevalue={"profId"}
                            options={options?.[`UniversityName${index + 1}`]}
                            onChange={(data) =>
                              handleChangeAuto(
                                `UniversityName${index + 1}`,
                                data
                              )
                            }
                            isrequired={true}
                            onSelect={(value) => {
                              setSelected((prevOptions) => ({
                                ...prevOptions,
                                [`UniversityName${index + 1}`]: value,
                              }));

                              setFieldValue(
                                `formData[${index}].instID`,
                                value?.profId
                              );
                              setFieldValue(
                                `formData[${index}].institutename`,
                                value?.instName
                              );
                              setFieldValue(
                                `formData[${index}].department`,
                                value?.deptName
                              );
                            }}
                          />
                        </div>
                        <div>
                          <FormikControl
                            control="InputLabel"
                            label={"Institute Name"}
                            // placeholder="Add Institute name"
                            name={`formData[${index}].institutename`}
                            type={"text"}
                            isrequired={true}
                          />
                        </div>
                        <div>
                          <FormikControl
                            control="InputLabel"
                            label={"Department"}
                            // placeholder="Add Department"
                            name={`formData[${index}].department`}
                            type={"text"}
                            isrequired={true}
                          />
                        </div>
                        <div>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer
                              components={["DesktopDateTimePicker"]}
                              sx={{
                                overflow: "hidden",
                                paddingTop: "0px",
                              }}
                            >
                              <DemoItem label="Meeting Date*">
                                <DesktopDateTimePicker
                                  defaultValue={dayjs(
                                    moment(new Date()).format(
                                      "YYYY-MM-DDTHH:mm"
                                    )
                                  )}
                                  minDateTime={dayjs(
                                    moment(new Date()).format(
                                      "YYYY-MM-DDTHH:mm"
                                    )
                                  )}
                                  onChange={(value) => {
                                    if (value && value.isValid()) {
                                      setFieldValue(
                                        `formData[${index}].date`,
                                        value.$d
                                      );
                                    }
                                  }}
                                />
                              </DemoItem>
                            </DemoContainer>
                          </LocalizationProvider>

                          <TextError>
                            {errors?.formData?.[index]?.date}
                          </TextError>
                        </div>
                        <div>
                          <FormikControl
                            control="InputLabel"
                            label={"Note"}
                            // placeholder="Add note"
                            name={`formData[${index}].note`}
                            type={"text"}
                            isrequired={true}
                          />
                        </div>
                        {index > 0 && hoveredtitle === index && (
                          <div
                            className="absolute top-0 right-0 addition_button rounded-[5px] cursor-pointer"
                            onClick={() => {
                              remove(index);
                            }}
                          >
                            <ClearIcon fontSize="small" />
                          </div>
                        )}
                        <div className="flex justify-end mt-[1.25rem] gap-4">
                          <div
                            onClick={() => {
                              if (values.formData.length < 6) {
                                push({
                                  instID: 0,
                                  institutename: "",
                                  department: "",
                                  note: "",
                                  date: "",
                                });
                              }
                            }}
                          >
                            <Button type="" text="+Plan" />
                          </div>
                          <div>
                            <Button
                              type="submit"
                              text="Submit"
                              loading={loading}
                              disabled={loading}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </FieldArray>
            </Form>
          )}
        </Formik>
      </div>
    </Fragment>
  );
};

export default ScheduleMeeting;
