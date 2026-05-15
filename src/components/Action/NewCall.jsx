import React, { useEffect, useMemo, useState } from "react";
import { Formik, Form, FieldArray, Field } from "formik";
import FormControl from "../Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import { useLocation, useNavigate } from "react-router-dom";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction";
import * as Yup from "yup";
import {
  ADD_NEW_FOLLOW_UP_CALL,
  GETSEARCH,
  GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
  GET_BOOK_ADOPTION_RELATED_TO_CALL,
  GET_CALL_HISTORY_TABLE_DATA,
  GET_CALL_SALES_PIPELINE_DATA,
  METTING_TYPE,
} from "../../utils/Services/apiroutes";
import moment from "moment";
import { toast } from "react-toastify";
import ClearIcon from "@mui/icons-material/Clear";
import TableLayout from "../Common/TableLayout";
import WordWrapEllipse from "../../components/Common/WordWrapEllipse";
import SimpleHeading from "../Common/Controls/Headings/SimpleHeading";
import PredefinedModal from "../Common/Modals/CommonModal/CommonModal2";
import BrowseActionSample from "../Browse/BrowActionSample";
import BookAdoption from "./BookAdoption";
import ClosedLost from "./ClosedLost";
function NewCall() {
  const navigate = useNavigate();
  const [additionFieldValues, setadditionFieldValues] = useState({
    titlepromoted: [0],
    titleinuse: [0],
  });
  const [formdata, setformdata] = useState({});
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const [refreshvalue, setrefreshvalue] = useState(false);
  const [isFollowedUp, setIsFollowedUp] = useState();
  const [csptableData, setcspTableData] = useState();
  const [bookAdoptionData, setBookAdoptionData] = useState();
  const [openModal, setopenModal] = useState({
    open: false,
    data: [],
  });
  const [loading, setloading] = useState(false);
  const location = useLocation();
  const [options, setOptions] = useState({
    major: [],
    minor: [],
    level1: [],
    level2: [],
    level3: [],
    level4: [],
    potentialrole: [
      {
        key: 1,
        label: "Potential Author",
      },
      {
        Key: 2,
        label: "Potential Reviewer",
      },
      {
        key: 3,
        label: "Both",
      },
    ],
    probability: [
      { key: 25, label: "25%" },
      { key: 50, label: "50%" },
      { key: 75, label: "75%" },
      { key: 100, label: "100%" },
    ],
    callStatus: [
      {
        key: 1,
        label: "Open",
      },
      {
        key: 2,
        label: "Close",
      },
    ],
    meetingType: [],
  });
  const [selected, setSelected] = useState({
    major: "",
    minor: "",
    level1: "",
    level2: "",
    level3: "",
    level4: "",
    titlepromoted: [
      {
        title: "",
        quantity: "",
        salesforcast: "",
        monthofsale: "",
      },
    ],
  });
  const [selectedPreValue, setSelectedPreValue] = useState();
  const handleChangeAuto = async (data, name) => {
    if (name?.length >= 3) {
      // setrefreshvalue(false);

      setselectedMultipleValue((prev) => ({
        [data]: name,
      }));
    }
  };

  const CspTableDataColumns = useMemo(
    () => [
      {
        Header: "isbn",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {/* {`${value?.title}`}{" "} */}
                    <WordWrapEllipse MaxWidth={"200px"} Text={value?.isbn} />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "title",
        accessor: (value) => {
          return (
            <>
              {
                <div className="c">
                  <WordWrapEllipse MaxWidth={"200px"} Text={value?.title} />
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Professor Name",
        accessor: (value) => {
          return (
            <>
              {
                <div className="c">
                  <WordWrapEllipse
                    MaxWidth={"200px"}
                    Text={value?.professorName}
                  />
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Author",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <WordWrapEllipse
                    MaxWidth={"200px"}
                    Text={value?.authorName}
                  />
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "copy Requested",
        accessor: (value) => {
          return (
            <>
              {
                <div className="">
                  <span className="f">{`${value?.copyRequested}`}</span>
                </div>
              }
            </>
          );
        },
      },

      {
        Header: "Requested Date",
        accessor: (value) => {
          return (
            <>{<div className="cursor-pointer">{value?.requestedDate}</div>}</>
          );
        },
      },
    ],
    []
  );
  const bookAdoptionTableDataColumns = useMemo(
    () => [
      {
        Header: "Title Adopted",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {/* {`${value?.title}`}{" "} */}
                    <WordWrapEllipse MaxWidth={"200px"} Text={value?.title} />
                  </span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Adopted Quantity",
        accessor: (value) => {
          return (
            <>
              {
                <div className="c">
                  <WordWrapEllipse MaxWidth={"200px"} Text={value?.quantity} />
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Adopted Month and Year",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <>
              {
                <div className="c">
                  <WordWrapEllipse
                    MaxWidth={"200px"}
                    Text={value?.adoptionMonthYear}
                  />
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Professor Name",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <WordWrapEllipse MaxWidth={"200px"} Text={value?.profName} />
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "University/Institute",
        accessor: (value) => {
          return (
            <>
              {
                <div className="">
                  <span className="f">{`${value?.instName}`}</span>
                </div>
              }
            </>
          );
        },
      },
    ],
    []
  );
  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const firstValue = selectedMultipleValue[firstKey];
      if (firstValue) {
        const endpoints = {
          profID: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
          course: GETSEARCH,
          titlepromoted1: GETSEARCH,
          title: GETSEARCH,
          publishe: GETSEARCH,
          titlepromoted2: GETSEARCH,
          titlepromoted3: GETSEARCH,
          titlepromoted4: GETSEARCH,
          titlepromoted5: GETSEARCH,
          titlepromoted6: GETSEARCH,
          titlepromoted7: GETSEARCH,
        };

        const new_data = {
          profID: { getThese: "profAsperseacrh", q: firstValue },
          course: { getThese: "course", q: firstValue },
          title: { getThese: "bookCriteria", q: firstValue },
          titlepromoted1: { getThese: "bookCriteria", q: firstValue },
          titlepromoted2: { getThese: "bookCriteria", q: firstValue },
          titlepromoted3: { getThese: "bookCriteria", q: firstValue },
          titlepromoted4: { getThese: "bookCriteria", q: firstValue },
          titlepromoted5: { getThese: "bookCriteria", q: firstValue },
          titlepromoted6: { getThese: "bookCriteria", q: firstValue },
          titlepromoted7: { getThese: "bookCriteria", q: firstValue },
          publishe: { getThese: "publisher", q: firstValue },
        };

        try {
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

  const handleSubmit = async (value, { resetForm }) => {
    try {
      setloading(true);
      const new_data = {
        ...value?.formData,
        planId: location?.state?.data?.planId ?? 0,
        profID: Number(selected?.profID?.profId),
        instID: Number(selected?.profID?.instId),
        deptID: Number(selected?.profID?.deptId),
        meetingDate: moment(value?.formData?.cspCreatedDate).format(
          "YYYY-MM-DD"
        ),
        meetingType: Number(value?.formData?.meetingType),
        callType: value?.formData?.CallType
          ? Number(value?.formData?.CallType)
          : 1,
        mobile: value?.formData?.mobilenumber,
        titlePromated: selected?.titlepromoted?.map((item) =>
          Number(item?.id ?? item?.bookId)
        ),
        callSalesPipelineDtos: value?.titlePromoted?.map((item, index) => ({
          title: item?.title,
          instName: selected?.profID?.instName,
          enrolementSize: item?.quantity,
          salesForecast: item?.salesforcast,
          monthOfSale: moment(item?.monthofsale?.trim()).format("MMMM YYYY"),
          salesPipeId: Number(item?.id ?? item?.bookId),
          bookId: Number(
            selected?.titlepromoted?.[index]?.id ??
              selected?.titlepromoted?.[index]?.bookId
          ),
          ...(isFollowedUp && {
            probability: item?.probability,
          }),
        })),
        courseID: Number(selected?.course?.courseID),
        formValue: "newCall",
        fromDesktop: "From Desktop",
        cspAuthTitlePubDtos: value?.formData2?.map((item, index) => ({
          usedBookTitle: item?.titlename,
          usedBookAuthor: item?.authorname,
          usedBookPublisher: item?.publishe,
          titleCompedId:
            location?.state?.data?.cspAuthTitlePubDtos?.[index]
              ?.titleCompedId ?? 0,
        })),

        cspId: location?.state?.data?.cspId
          ? Number(location?.state?.data?.cspId)
          : 0,
      };
      delete new_data.instname;
      delete new_data?.department;
      delete new_data?.mobilenumber;
      delete new_data?.cspCreatedDate;
      delete new_data?.titledata;
      delete new_data?.cspStatus;
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: ADD_NEW_FOLLOW_UP_CALL,
        Type: "body",
        Data: new_data,
      });
      // toast.success(result?.message);
      setSelected({
        major: "",
        minor: "",
        level1: "",
        level2: "",
        level3: "",
        level4: "",
        titlepromoted: [],
      });
      setrefreshvalue(true);
      setopenModal({
        open: true,
        data: result,
        index: 0,
      });
      setadditionFieldValues({
        titleinuse: [0],
        titlepromoted: [0],
      });
      setloading(false);
      resetForm({
        values: {
          formData: {
            profID: "",
            instID: "",
            department: "",
            email: "",
            mobilenumber: "",
            courseID: "",
            notes: "",
            cspStatus: "Open",
            cspCreatedDate: "",
            meetingType: "1",
            enrollment: "",
            addPotential: "",
            actView: "",
            // Reset dynamically generated titledata fields if needed
          },
          formData2: [], // Set formData2 as an empty array to reset
        },
        formData2: [],
        titlePromoted: [
          { title: "", quantity: "", salesforcast: "", monthofsale: "" },
        ],
      });
    } catch (err) {
      setloading(false);

      console.error(err);
    }
  };

  const schema = Yup.object().shape({
    formData: Yup.object().shape({
      profID: Yup.string().required("Professor name is required"),
      instID: Yup.string().required("Institute is required"),
      department: Yup.string().required("Department is required"),
      email: Yup.string().required("Email is required"),
      // mobilenumber: Yup.string().required("Mobile is required"),
      // cspStatus: Yup.string().required("Email is required"),
      courseID: Yup.string().required("Course is required"),
      notes: Yup.string().required("Notes is required"),
      cspCreatedDate: Yup.string().required("Meeting date is required"),
      meetingType: Yup.string().required("Meeting type is required"),
      mobilenumber: Yup.string().required("Meeting type is required"),
      // enrollment: Yup.string().required("Enrollment is required"),
      enrollment: Yup.number()
        .required("Enrollment is required")
        .moreThan(
          Yup.ref("addPotential"),
          "Enrollment must be greater than potential"
        ),
      addPotential: Yup.string().required("Potential  is required"),
      // ...additionFieldValues?.titlepromoted?.reduce((acc, item, index) => {
      //   acc[`titledata${index}`] = Yup.string().required(
      //     "Title promoted  is required"
      //   );
      //   return acc;
      // }, {}),

      actView: Yup.string().required("Potential role is required"),
    }),
    formData2: Yup.array().of(
      Yup.object().shape({
        authorname: Yup.string().required("Author name is required"),
        titlename: Yup.string().required("Title name is required"),
        publishe: Yup.string().required("Publisher name is required"),
      })
    ),
    titlePromoted: Yup.array().of(
      Yup.object().shape({
        title: Yup.string().required("Title is required"),
        quantity: Yup.string().required("Quantity is required"),
        salesforcast: Yup.string().required("Sales ForeCast is required"),
        monthofsale: Yup.string().required("Month Of Sale is required"),
      })
    ),
  });

  const handleAdopted = async ({ Formdata, value }) => {
    if (value?.id === 7) {
      setopenModal({
        open: true,
        data: value,
        index: 3,
      });
    }
    if (!location?.state?.data?.cspId) return;
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: GET_BOOK_ADOPTION_RELATED_TO_CALL,
        Type: "param",
        Data: {
          cspId: location?.state?.data?.cspId,
        },
        IsFullReturn: true,
      });
      if (value?.id === 6) {
        setopenModal({
          open: true,
          data: {
            formData: Formdata?.formData,
            SelecteOption: selected,
          },
          index: 2,
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const result = await COMMON_API_GET_FUNCTION({
          UrlPath: METTING_TYPE,
          ISRETURNABLE: false,
        });
        const result2 = await COMMON_API_POST_FUNCTION({
          UrlPath: GETSEARCH,
          Type: "body",
          Data: { getThese: "publisher", q: "AS" },
        });
        setOptions((prev) => ({
          ...prev,
          meetingType: result?.object,
          publishe: result2?.res?.object ?? [],
        }));
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  useState(() => {
    if (location?.state?.data) {
      setformdata({
        profID: location?.state?.data?.professorName,
        instID: location?.state?.data?.instituteName,
        notes: location?.state?.data?.note,
        cspCreatedDate: moment(location?.state?.data?.planDate).format(
          "YYYY-MM-DD"
        ),
        department: location?.state?.data?.departmentName,
        email: location?.state?.data?.professorEmail,
        mobilenumber: location?.state?.data?.professorContactNumber,
        // titiledata0: location?.state?.data?.bookAuthor,

        titledata: location?.state?.data?.titlePromated ?? "",
        courseID: location?.state?.data?.course,
        addPotential: location?.state?.data?.addPotential,
        enrollment: location?.state?.data?.enrollment,
        meetingType: location?.state?.data?.meetingType,
        actView: location?.state?.data?.actView,
        titleinuse: location?.state?.data?.cspAuthTitlePubDtos,
        cspStatus: location?.state?.data?.cspStatus,
        CallType: String(location?.state?.data?.callType),
      });

      setSelected((prev) => ({
        ...prev,
        profID: {
          deptId:
            location?.state?.data?.deptID ??
            location?.state?.data?.departmentId,
          deptName: location?.state?.data?.departmentName,
          email: "",
          instId:
            location?.state?.data?.instID ?? location?.state?.data?.instituteId,
          instName: location?.state?.data?.instituteName,
          phoneNo: "",
          profId:
            location?.state?.data?.profID ?? location?.state?.data?.professorId,
          profName: location?.state?.data?.professorName,
        },
        course: {
          courseID: location?.state?.data?.courseID,
        },
        ...(location?.state?.data?.titlePromated && {
          titlepromoted: location?.state?.data?.titlePromated,
        }),
      }));

      setadditionFieldValues((prev) => ({
        ...prev,
        titlepromoted:
          location?.state?.data?.titlePromated?.length > 0
            ? location?.state?.data?.titlePromated?.map((item, index) => index)
            : [0],
        titleinuse:
          location?.state?.data?.cspAuthTitlePubDtos?.length > 0
            ? location?.state?.data?.cspAuthTitlePubDtos?.map(
                (item, index) => index
              )
            : [0],
      }));

      if (location?.state?.data?.cspId) {
        (async () => {
          const result = await COMMON_API_GET_FUNCTION({
            UrlPath: `${GET_CALL_HISTORY_TABLE_DATA}?cspId=${location?.state?.data?.cspId}`,
            ISRETURNABLE: false,
          });
          const result2 = await COMMON_API_GET_FUNCTION({
            UrlPath: GET_BOOK_ADOPTION_RELATED_TO_CALL,
            Type: "param",
            Data: {
              cspId: location?.state?.data?.cspId,
            },
            IsFullReturn: true,
          });
          const result3 = await COMMON_API_GET_FUNCTION({
            UrlPath: GET_CALL_SALES_PIPELINE_DATA,
            Type: "param",
            Data: {
              cspId: location?.state?.data?.cspId,
            },
            IsFullReturn: true,
          });

          setcspTableData(result?.object ?? []);
          setBookAdoptionData(result2?.data?.object ?? []);
          setSelected((prev) => ({
            ...prev,
            titlepromoted: result3?.data?.object ?? [],
          }));

          setSelectedPreValue((prev) => ({
            ...prev,
            titlepromoted: result3?.data?.object ?? [],
          }));
        })();
      }
    }
  }, [location]);

  const PopupData = [
    {
      id: 1,
      Header: openModal?.data?.message,
      content: (
        <div>
          <div className="flex justify-end mt-[1.25rem] gap-4">
            <div>
              {!location?.state?.data && (
                <Button
                  type="submit"
                  text="Save Call"
                  click={() => {
                    setopenModal(false);
                  }}
                />
              )}
            </div>
            {location?.state?.data && (
              <div>
                <Button
                  type="button"
                  text={`Close`}
                  click={() => {
                    setopenModal(false);
                  }}
                />
              </div>
            )}
            <div>
              <Button
                type="button"
                text={`${
                  location?.state?.data ? "Update" : "Save"
                } Call & Request Sample`}
                click={() => {
                  setopenModal({
                    open: true,
                    data: openModal?.data,
                    index: 1,
                  });
                }}
              />
            </div>
          </div>
        </div>
      ),
      MaxWidth: 1000,
    },
    {
      id: 2,
      Header: "Sampled",
      content: (
        <BrowseActionSample
          Data={{ cspId: openModal?.data?.object }}
          DeptId={selected?.profID?.deptId}
          handleClose={() => {
            setopenModal(false);
          }}
        />
      ),
      MaxWidth: 1000,
    },
    {
      id: 3,
      Header: "Book Adoption",
      content: (
        <BookAdoption
          Data={openModal?.data}
          HandleClose={() => {
            setopenModal(false);
          }}
          showHeader={false}
          // showAdditionButton={true}
          cspId={location?.state?.data?.cspId}
        />
      ),
      MaxWidth: 1000,
    },
    {
      id: 3,
      Header: "Closed (Lost)",
      content: (
        <ClosedLost
          Data={selected?.titlepromoted}
          HandleClose={() => {
            setopenModal(false);
          }}
          showHeader={false}
          // showAdditionButton={true}
          cspId={location?.state?.data?.cspId}
        />
      ),
      MaxWidth: 1000,
    },
  ];

  //   <BrowseActionSample
  //   Data={openModal?.data}
  //   handleClose={() => {
  //     setOpenModal(false);
  //   }}
  // />

  return (
    <div>
      <Formik
        initialValues={{
          formData: {
            profID: formdata?.profID ?? "",
            instID: formdata?.instID ?? "",
            department: formdata?.department ?? "",
            email: formdata?.email ?? "",
            mobilenumber: formdata?.mobilenumber,
            courseID: formdata?.courseID ?? "",
            notes: formdata?.notes ?? "",
            cspStatus: formdata?.cspStatus ?? "Open",
            cspCreatedDate: formdata?.cspCreatedDate ?? "",
            meetingType: formdata?.meetingType ?? "1",
            enrollment: formdata?.enrollment ?? "",
            addPotential: formdata?.addPotential ?? "",
            actView: formdata?.actView ?? "",

            CallType:
              formdata?.CallType ?? options.meetingType?.CallType?.[0]?.id ?? 1,
            titledata: formdata?.titledata
              ? formdata?.titledata?.map((item) => item?.title)
              : [""],
          },
          formData2: additionFieldValues?.titleinuse?.map((item, index) => ({
            authorname: formdata?.titleinuse?.[index]?.usedBookAuthor,
            titlename: formdata?.titleinuse?.[index]?.usedBookTitle,
            publishe: formdata?.titleinuse?.[index]?.usedBookPublisher,
          })),
          titlePromoted:
            selectedPreValue?.titlepromoted?.length > 0
              ? selectedPreValue?.titlepromoted?.map((item) => ({
                  title: item?.title ?? "",
                  quantity: item?.enrolementSize ?? "",
                  salesforcast: item?.salesForecast ?? "",
                  monthofsale: item?.monthOfSale
                    ? moment(item?.monthOfSale).format("YYYY-MM")
                    : "",
                  probability: "",
                }))
              : [
                  {
                    title: "",
                    quantity: "",
                    salesforcast: "",
                    monthofsale: "",
                    probability: "",
                  },
                ],
        }}
        // enableReinitialize={additionFieldValues?.titleinuse}
        onSubmit={handleSubmit}
        validationSchema={schema}
        enableReinitialize={true}
      >
        {({ setFieldValue, values, errors }) => {
          return (
            <Form className="form_default">
              {/* <Loader loading={loading} /> */}

              <div
                className={`grid  lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-[1rem] mb-[1rem]`}
              >
                <div className="flex gap-2">
                  <div className="w-[90%]">
                    {" "}
                    <FormControl
                      control="CustomInputAutocomplete"
                      placeholdervalue={"Search Professor Name"}
                      label={"Professor Name"}
                      name={`formData.profID`}
                      inputvaluedata={values.formData.profID}
                      optionlablename={"profName"}
                      optionlablevalue={"profId"}
                      options={options?.profID}
                      onChange={(data) => handleChangeAuto(`profID`, data)}
                      RefreshValue={refreshvalue}
                      onSelect={(value) => {
                        setrefreshvalue(false);
                        setSelected((prevOptions) => ({
                          ...prevOptions,
                          [`profID`]: value,
                        }));
                        setFieldValue(`formData.instID`, value?.instName);
                        setFieldValue(`formData.department`, value?.deptName);
                        setFieldValue(`formData.email`, value?.email);
                        setFieldValue(`formData.mobilenumber`, value?.phoneNo);
                      }}
                      isrequired={true}
                    />
                  </div>
                  <div
                    className={
                      "addition_button w-[10%] text-center flex justify-center items-center cursor-pointer rounded-[5px] mt-[1.6rem] W-[10%] h-[40px]"
                    }
                    onClick={() => {
                      navigate("/action/contact");
                    }}
                  >
                    +
                  </div>
                </div>
                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Institute Name"}
                    // placeholder="Institute Name"
                    name="formData.instID"
                    inputvaluedata={values.formData.instID}
                    type={"text"}
                    disabled={true}
                    isrequired={true}
                  />
                </div>
                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Department Name"}
                    // placeholder="Department Name"
                    name="formData.department"
                    type={"text"}
                    disabled={true}
                    isrequired={true}
                  />
                </div>
                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Email"}
                    // placeholder="Email"
                    name="formData.email"
                    type={"email"}
                    disabled={true}
                    isrequired={true}
                  />
                </div>

                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Mobile Number"}
                    // placeholder="Mobile Number"
                    name="formData.mobilenumber"
                    type={"number"}
                    isrequired={true}
                    // disabled={true}
                  />
                </div>
                <div className="col-span-1 lg:col-span-4 md:col-span-2 sm:col-span-1 border-b-2  border-[#3942B0] rounded-lg">
                  <div className="my-[1.25rem]">
                    <FormControl
                      control="SubHeading"
                      title={"Title Promoted"}
                    />
                  </div>
                  <div className=" grid grid-cols-4  gap-4">
                    <FieldArray name="titlePromoted">
                      {({ push, remove }) => (
                        <>
                          {values?.titlePromoted?.map((_, index) => (
                            <div
                              className={`col-span-4 grid sm:grid-cols-1 md:grid-cols-2  ${
                                isFollowedUp
                                  ? "lg:grid-cols-5"
                                  : "lg:grid-cols-4"
                              }  gap-[1rem] mb-[1rem]`}
                              key={index}
                            >
                              <div>
                                <FormControl
                                  control="CustomInputAutocomplete"
                                  placeholdervalue={"Search Title"}
                                  label={"Title Promoted"}
                                  // name={`formData.profID`}
                                  name={`titlePromoted[${index}].title`}
                                  inputvaluedata={
                                    values.titlePromoted?.[index]?.title
                                  }
                                  optionlablename={"title"}
                                  optionlablevalue={"id"}
                                  options={options?.title}
                                  onChange={(data) =>
                                    handleChangeAuto(`title`, data)
                                  }
                                  isrequired={true}
                                  type="text"
                                  showError={true}
                                  Err={errors?.formData?.[`titledata${index}`]}
                                  onSelect={(value) => {
                                    setSelected((prevOptions) => {
                                      const updatedTitlePromoted = [
                                        ...prevOptions.titlepromoted,
                                      ];
                                      updatedTitlePromoted[index] = value;

                                      return {
                                        ...prevOptions,
                                        titlepromoted: updatedTitlePromoted,
                                      };
                                    });
                                  }}
                                />
                              </div>
                              <div>
                                <FormControl
                                  control="InputLabel"
                                  label={"Quantity"}
                                  // placeholder="Add Quantity"
                                  name={`titlePromoted[${index}].quantity`}
                                  // inputvaluedata={data.enrolementSize}
                                  type="number"
                                  isrequired
                                />
                              </div>
                              <div>
                                <FormControl
                                  control="InputLabel"
                                  label={"Sale Forecast (Amount)"}
                                  name={`titlePromoted[${index}].salesforcast`}
                                  // inputvaluedata={data.salesForecast}
                                  type="number"
                                  isrequired
                                />
                              </div>
                              <div className="flex gap-2">
                                <div className="w-[90%]">
                                  {" "}
                                  <FormControl
                                    control="InputLabel"
                                    label="Month Of Sale"
                                    placeholder="Select Month"
                                    name={`titlePromoted[${index}].monthofsale`}
                                    type="month"
                                    Mindate={new Date()}
                                    isrequired
                                  />
                                </div>
                                <div
                                  className={`${
                                    index === values.titlePromoted.length - 1 &&
                                    values.titlePromoted.length < 7
                                      ? "addition_button"
                                      : "substraction_button"
                                  } w-[10%] text-center flex justify-center items-center cursor-pointer rounded-[5px] max-h-[40px] mt-[1.5rem]`}
                                  onClick={() => {
                                    if (
                                      index ===
                                        values.titlePromoted.length - 1 &&
                                      values.titlePromoted.length < 7
                                    ) {
                                      // Add a new empty field
                                      push({
                                        title: "",
                                        quantity: "",
                                        salesforcast: "",
                                        monthofsale: "",
                                      });
                                    } else {
                                      // Remove the field at the current index
                                      remove(index);
                                    }
                                  }}
                                >
                                  {index === values.titlePromoted.length - 1 &&
                                  values.titlePromoted.length < 7
                                    ? "+"
                                    : "-"}
                                </div>
                              </div>
                              {isFollowedUp && (
                                <div>
                                  <FormControl
                                    control="SelectLabel"
                                    label={"Probability"}
                                    // placeholder="Add Quantity"
                                    name={`titlePromoted[${index}].probability`}
                                    // inputvaluedata={data.enrolementSize}
                                    options={options.probability}
                                    type="number"
                                    // isrequired
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </>
                      )}
                    </FieldArray>
                  </div>
                </div>
              </div>

              <div
                className={`grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-[1rem] mb-[1rem]`}
              >
                <div>
                  <FormControl
                    control="CustomInputAutocomplete"
                    label={"Course"}
                    name={`formData.courseID`}
                    optionlablename={"course"}
                    optionlablevalue={"courseID"}
                    RefreshValue={refreshvalue}
                    placeholdervalue={"Search Course"}
                    inputvaluedata={values.formData?.courseID}
                    options={options?.course}
                    onChange={(data) => handleChangeAuto(`course`, data)}
                    isrequired={true}
                    onSelect={(value) => {
                      setSelected((prevOptions) => ({
                        ...prevOptions,
                        [`course`]: value,
                      }));
                    }}
                  />
                </div>
                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Note"}
                    isrequired={true}
                    name="formData.notes"
                    // placeholder="Add Note"
                    type={"text"}
                  />
                </div>
                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Meeting Date"}
                    isrequired={true}
                    name="formData.cspCreatedDate"
                    placeholder="Add Course"
                    type={"date"}
                  />
                </div>
                <div>
                  <FormControl
                    control="SelectLabel"
                    label={"Meeting Type"}
                    isrequired={true}
                    name="formData.meetingType"
                    placeholder="Add Course"
                    optionLabelName={"meetingType"}
                    optionsLabelValue={"id"}
                    onSelect={(value) => {
                      if (Number(value) === 6 || Number(value) === 7) {
                        setFieldValue(`formData.cspStatus`, "Close");
                      } else {
                        setFieldValue(`formData.cspStatus`, "Open");
                      }
                    }}
                    options={options.meetingType?.meetingType}
                    type={"date"}
                  />
                </div>
                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Enrollment"}
                    isrequired={true}
                    name="formData.enrollment"
                    // placeholder="Add Enrollment"
                    type={"number"}
                  />
                </div>

                <div>
                  <FormControl
                    control="InputLabel"
                    label={"Potential"}
                    name="formData.addPotential"
                    isrequired={true}
                    // placeholder="Add Potential"
                    type={"number"}
                  />
                </div>
                <div>
                  <FormControl
                    control="SelectLabel"
                    label={"Potential Role"}
                    name="formData.actView"
                    isrequired={true}
                    options={options.potentialrole}
                  />
                </div>
                <div>
                  <FormControl
                    control="SelectLabel"
                    label={"Call Type"}
                    name="formData.CallType"
                    options={options.meetingType?.CallType}
                    optionLabelName={"callType"}
                    optionsLabelValue={"id"}
                    showSelect={false}
                    getselectvalue={(value) => {
                      setIsFollowedUp(
                        Number(value?.id) === 2 ||
                          Number(value?.id) === 3 ||
                          Number(value?.id) === 4 ||
                          Number(value?.id) === 5
                      );
                      handleAdopted({ Formdata: values, value: value });
                    }}
                    isrequired={true}
                    // disabled={true}
                  />
                </div>
              </div>
              <div className="border-b-2  border-[#3942B0] rounded-lg">
                {" "}
                <div className="my-[1.25rem]">
                  <FormControl control="SubHeading" title={"Title in Use"} />
                </div>
                <FieldArray name="formData2">
                  {({ push, remove }) => (
                    <>
                      {values.formData2.map((_, index) => (
                        <div
                          className={`grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-[1rem] mb-[1rem]`}
                          key={index}
                        >
                          <div>
                            <FormControl
                              control="InputLabel"
                              label={"Author Name"}
                              name={`formData2[${index}].authorname`}
                              // inputvaluedata={values?.formData?.[index]?.authorname}
                              // placeholder="Add Author Name"
                              type={"text"}
                              isrequired={true}
                            />
                          </div>
                          <div>
                            <FormControl
                              control="InputLabel"
                              label={"Title Name"}
                              name={`formData2[${index}].titlename`}
                              // placeholder="Add Title Name"
                              type={"text"}
                              isrequired={true}
                            />
                          </div>
                          <div>
                            {/* <FormControl
                            control="InputLabel"
                            label={"Publisher Name"}
                            name={`formData2[${index}].publishe`}
                            // placeholder="Add Publisher Name"
                            type={"text"}
                            isrequired={true}
                          /> */}
                            <FormControl
                              control="CustomInputAutocomplete"
                              placeholdervalue={"Search Professor Name"}
                              label={"Publisher Name"}
                              // name={`formData.profID`}
                              name={`formData2[${index}].publishe`}
                              inputvaluedata={
                                values.formData2?.[index]?.publishe
                              }
                              optionlablename={"publisherName"}
                              optionlablevalue={"id"}
                              options={options?.publishe}
                              // onChange={(data) =>
                              //   handleChangeAuto(`publishe`, data)
                              // }
                              RefreshValue={refreshvalue}
                              isrequired={true}
                            />
                          </div>
                          <div
                            className={`${
                              index === values.formData2.length - 1 &&
                              values.formData2.length < 7
                                ? "addition_button"
                                : "substraction_button"
                            } w-[10%] text-center flex justify-center items-center cursor-pointer rounded-[5px] max-h-[40px] mt-[1.5rem]`}
                            onClick={() => {
                              if (
                                index === values.formData2.length - 1 &&
                                values.formData2.length < 7
                              ) {
                                // Add a new empty field
                                push({
                                  authorname: "",
                                  titlename: "",
                                  publishe: "",
                                });
                              } else {
                                // Remove the field at the current index
                                remove(index);
                              }
                            }}
                          >
                            {index === values.formData2.length - 1 &&
                            values.formData2.length < 7
                              ? "+"
                              : "-"}
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </FieldArray>
              </div>

              <div className="flex justify-end mt-[1.25rem] gap-4 mt-2">
                <div>
                  <Button
                    type="submit"
                    text={
                      location?.state?.data?.instituteName ? "Update" : "Submit"
                    }
                    loading={loading}
                    disabled={loading}
                  />
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>

      {csptableData?.length > 0 && (
        <div>
          <SimpleHeading title={"Sampled History"} />
          <div className="mt-2 max-h-[200px] overflow-y-auto">
            <TableLayout
              columns={CspTableDataColumns}
              data={csptableData ?? []}
              // loading={loading}
            />
          </div>
        </div>
      )}

      {bookAdoptionData?.length > 0 && (
        <div className="mt-2">
          <SimpleHeading title={"Adopted Book(s)"} />
          <div className="mt-2 max-h-[200px] overflow-y-auto">
            <TableLayout
              columns={bookAdoptionTableDataColumns}
              data={bookAdoptionData ?? []}
              // loading={loading}
            />
          </div>
        </div>
      )}
      {openModal?.open && (
        <PredefinedModal
          OPENPOPUP={openModal?.open}
          Header={PopupData?.[openModal?.index]?.Header}
          CONTENT={PopupData?.[openModal?.index]?.content}
          MAXWIDTH={PopupData?.[openModal?.index]?.MaxWidth}
          HANDLECLSOEPOPUP={() => {
            setopenModal(false);
          }}
          HandleClosePopup={() => {
            setopenModal(false);
          }}
        />
      )}
    </div>
  );
}

export default NewCall;
