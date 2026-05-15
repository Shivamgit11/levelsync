import React, { useEffect, useMemo, useState } from "react";
import FormControl from "../Common/Controls/FormControl";
import Loader from "../Common/Loader";
import Button from "../../components/Common/Buttons/Default";
import { Formik, Form } from "formik";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
  GETALLSTATEAPI,
  GETDATA,
} from "../../utils/Services/apifunction";
import {
  GETSEARCH,
  GETUSERADDRESS,
  GETUSERCURRENT,
  GET_REQUEST_BOOK,
  POST_REQUEST_BOOK,
} from "../../utils/Services/apiroutes";
import TableLayout from "../Common/TableLayout";
import { connect, useDispatch, useSelector } from "react-redux";
import { getRequestedBookData } from "../../utils/Store/Action/Actionslice";
import { toast } from "react-toastify";
import PredefinedModal from "../Common/Modals/CommonModal/CommonModal2";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import SpinnerLoader from "../Common/Spinner";

const RequestMultipleBooks = (action) => {
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState({ shipOption: true, state: {} });
  const [openModal, setOpenModal] = useState(false);

  const [allData, setAllData] = useState({});
  const [options, setOptions] = useState({ city: [], state: [] });
  const [formdata, setformdata] = useState();
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const [searchValue, setSearchValue] = useState();
  const [selectedBooks, setselectedBooks] = useState([]);
  const [isdataloading, setisdataloading] = useState(true);
  const [isSelected, setIsSelected] = useState(false);
  const [submissionloading, setsubmisssionloading] = useState(false);
  const { RequestBookData, requestbookloading } = useSelector(
    (state) => state?.action
  );
  const dispatch = useDispatch();

  const BrowseBookAdoptionColumn = useMemo(() => {
    const columns = [
      {
        Header: "Isbn",
        accessor: (value) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.isbn}`}</span>
          </div>
        ),
      },
      {
        Header: "Title",
        accessor: (value) => (
          <div className="cursor-pointer">
            <WordWrapEllipse
              MaxWidth={openModal ? "200px" : "400px"}
              Text={value?.title}
            />
          </div>
        ),
      },
      {
        Header: "Author",
        accessor: (value) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse
                MaxWidth={openModal ? "200px" : "400px"}
                Text={value?.author}
              />
            </span>
          </div>
        ),
      },
      {
        Header: "Edition",
        accessor: (value) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.edition}`}</span>
          </div>
        ),
      },
      {
        Header: "Copy Available",
        MinWidth: "150px",
        accessor: (value) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.copyAvailable}`}</span>
          </div>
        ),
      },
      {
        Header: "Copy Requested",
        MinWidth: "150px",
        accessor: (value, index) => (
          <div className="cursor-pointer max-w-[100px]">
            <input
              onChange={(e) => {
                setselectedBooks((prev) => {
                  const updatedBooks = [...prev];
                  if (!updatedBooks[index]) {
                    updatedBooks[index] = {
                      ...value,
                      searchValue: e.target.value,
                    };
                  } else {
                    updatedBooks[index] = {
                      ...updatedBooks[index],
                      searchValue: e.target.value,
                    };
                  }
                  return updatedBooks;
                });
              }}
              id={`${index}`}
              type="number"
              value={
                selectedBooks?.find((item) => item?.isbn === value?.isbn)
                  ?.searchValue || ""
              }
              min={"1"}
              className="max-w-[100px]"
            />
          </div>
        ),
      },
    ];

    // Conditionally push the last column based on the condition (e.g., showDeleteIcon)

    columns.push({
      Header: " ",
      accessor: (value, index) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            setselectedBooks((prev) => prev.filter((_, i) => i !== index));
          }}
        >
          <span className="fullnamedata RemoveTablePadding cursor-pointer">
            {CENGAGE_SAMS_SVGS.deleteIconSvg}
          </span>
        </div>
      ),
    });

    return columns;
  }, [openModal, selectedBooks]); // Add showDeleteIcon as a dependency

  const fetchAddress = async () => {
    try {
      setLoading(true);
      const result = await GETDATA(GETUSERADDRESS);

      if (result?.res?.status == true) {
        setAllData((prev) => ({
          ...prev,
          address: result?.res?.object,
        }));
        setSelected((prev) => ({
          ...prev,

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

  const handleChangeAutocomple = async (data, name) => {
    if (name?.length >= 2) {
      setselectedMultipleValue((prev) => ({
        [data]: name,
      }));
    }
  };

  const requestBookTableData = () => {
    return (
      <div className=" ">
        {/* <SimpleHeading title={"Preview Request books"} /> */}
        <div className="mt-2 max-h-[80vh] overflow-auto">
          <TableLayout
            columns={BrowseBookAdoptionColumn}
            data={selectedBooks ?? []}
            loading={requestbookloading}
          />
        </div>
        <div className="flex gap-2 justify-end mt-4 ">
          <button
            className="default_btn"
            onClick={() => {
              setOpenModal(false);
            }}
          >
            Cancel
          </button>
          <button
            className="default_btn"
            disabled={submissionloading}
            onClick={() => {
              submissionRequest();
            }}
          >
            {submissionloading && (
              <SpinnerLoader loading={submissionloading} IsFormButton={true} />
            )}{" "}
            Request Book
          </button>
        </div>
      </div>
    );
  };

  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const result = await dispatch(getRequestedBookData(searchValue?.search));
      setselectedBooks(result?.payload);
      setisdataloading(false);
    }, 1000);
    return () => clearTimeout(delaysearcfun);
  }, [searchValue]);

  useEffect(() => {
    // fetchRequestedBook();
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
          setOptions((prev) => ({
            ...prev,
            state: _new_result,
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

    fetch();
  }, []);

  const handleRequestBooks = async (value) => {
    if (!value?.formData?.city) {
      toast.info("Please Enter The Address");
    } else {
      setformdata(value);
      setOpenModal(true);
    }

    // dispatch(setIsOpen(true));
    // dispatch(setModalBody(requestBookTableData()));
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
          requestedBooks: GET_REQUEST_BOOK,
          city: GETSEARCH,
        };

        try {
          const new_data = {
            requestedBooks: { search: firstValue ?? 9, rowCount: 3 },
            city: {
              getThese: "cityaccordingstate",
              q: firstValue,
              stateId: selected?.state?.id,
            },
          };
          const method = {
            requestedBooks: COMMON_API_GET_FUNCTION,
            city: COMMON_API_POST_FUNCTION,
          };

          const requestType = {
            requestedBooks: "param",
            city: "body",
          };
          const result = await method[firstKey]({
            UrlPath: endpoints[firstKey],
            Type: requestType[firstKey],
            Data: new_data[firstKey],
            ISRETURNABLE: false,
          });

          if (firstKey === "city") {
            setOptions((prevOptions) => ({
              ...prevOptions,
              [firstKey]: result?.res?.object ?? [],
            }));
          } else {
            setOptions((prevOptions) => ({
              ...prevOptions,
              [firstKey]: result?.object ?? [],
            }));
          }
        } catch (error) {
          console.error(error);
        }
      }
    }, 1000);
    return () => clearTimeout(delaysearcfun);
  }, [selectedMultipleValue]);

  const submissionRequest = async (values) => {
    try {
      setsubmisssionloading(true);
      const newData = {
        bookID: selectedBooks
          ?.filter((item) => item?.searchValue)
          ?.map((item) => Number(item?.bookID)),
        shipOption: formdata?.formData?.shipOption ? "1" : "2",
        copiesRequested: selectedBooks
          ?.filter((item) => item?.searchValue)
          ?.map((item) => Number(item?.searchValue)),
        addressLine1: formdata?.formData?.addressLine1,
        addressLine2: formdata?.formData?.addressLine2,
        city: formdata?.formData?.city,
        state: selected?.state?.[0]?.value ?? selected?.state?.value,
        pincode: formdata?.formData?.pincode,
      };
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: POST_REQUEST_BOOK,
        Type: "body",
        Data: newData,
      });

      if (result) {
        toast.success(result?.message);
        setsubmisssionloading(false);

        setOpenModal(false);
      }
    } catch (err) {
      setOpenModal(false);
      setsubmisssionloading(false);

      console.error(err);
    }
  };

  //
  return (
    <>
      <div className="">
        <Loader loading={loading} />
        <Formik
          enableReinitialize={true}
          initialValues={{
            formData: {
              shipOption: selected?.shipOption === true ? true : false,
              filedata: "",
              shipto: ` ${allData?.userInfo?.firstName} ${allData?.userInfo?.lastName}`,
              contNumber: allData?.userInfo?.contactNumber,
              addId: allData?.address?.addId,
              addressLine1: selected?.shipOption
                ? allData?.address?.addressLine1
                : "",
              addressLine2: selected?.shipOption
                ? allData?.address?.addressLine2
                : "",
              city: selected?.shipOption ? allData?.address?.city : "",
              state: selected?.shipOption ? allData?.address?.state : "",
              pincode: selected?.shipOption ? allData?.address?.pincode : "",
            },
          }}
          onSubmit={handleRequestBooks}
        >
          {({ values, setFieldValue, errors }) => {
            return (
              <Form className="form_default">
                <div>
                  <div className="flex justify-between">
                    <div>
                      <FormControl
                        control="SimpleHeading"
                        title={"Request Books"}
                      />
                    </div>
                    <div className="w-[300px]">
                      <FormControl
                        control="CustomInputAutocomplete"
                        label={"Search Books"}
                        name={`formData.requestedBooks`}
                        optionlablename={"title"}
                        optionlablevalue={"isbn"}
                        options={options?.requestedBooks}
                        onChange={(data) =>
                          handleChangeAutocomple(`requestedBooks`, data)
                        }
                        onSelect={(value) => {
                          if (
                            isSelected &&
                            selectedBooks?.some(
                              (item) => item?.isbn === value?.isbn
                            )
                          ) {
                            toast.info(
                              `ISBN - ${value?.isbn} is already selected`
                            );
                            return;
                          }
                          if (isSelected) {
                            setselectedBooks((prev) => [value, ...prev]);
                          } else {
                            setIsSelected(true);
                            setselectedBooks([value]);
                          }
                        }}
                        isrequired={true}
                      />
                    </div>
                  </div>
                  <div className="mt-[1%] max-h-[250px] overflow-auto">
                    <TableLayout
                      columns={BrowseBookAdoptionColumn}
                      data={selectedBooks ?? []}
                      loading={isdataloading}
                    />
                  </div>
                 

                  <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
                  >
                    <div>
                      <div className="mt-2">
                        <div
                          className="subheading "
                          style={{
                            marginTop: "0.5rem",
                            marginBottom: "0.5rem",
                          }}
                        >
                          Ship To
                        </div>
                      </div>
                      <div></div>
                      <div className="flex items-center gap-2">
                        <input
                          checked={!selected?.shipOption}
                          onClick={(prev) => {
                            setSelected((prev) => ({
                              ...prev,
                              shipOption: !selected?.shipOption,
                            }));
                          }}
                          type="radio"
                          name="other-address"
                          readOnly
                        />{" "}
                        <span>Other Address</span>
                      </div>
                    </div>
                    <div></div>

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
                        options={options?.state}
                        label={"State"}
                        name="formData.state"
                        {...(!selected?.shipOption && {
                          getselectvalue: (value) => {
                            setSelected((prev) => ({
                              ...prev,
                              state: value,
                            }));
                          },
                        })}
                        disabled={
                          selected?.shipOption === true ||
                          selected?.shipOption === "true"
                        }
                      />
                    </div>
                    <div>
                      <FormControl
                        control="CustomInputAutocomplete"
                        label={"City"}
                        name={`formData.city`}
                        optionlablename={"code"}
                        // selectedValue={options?.Department?.filter((item) =>
                        //   formdata?.deptList?.includes(item?.id)
                        // )}
                        inputvaluedata={values?.formData?.city}
                        optionlablevalue={"ID"}
                        options={options?.city}
                        onChange={(data) => handleChangeAutoCity(`city`, data)}
                        onSelect={(value) => {}}
                        isrequired={true}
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

                  <div></div>
                  <div className="flex justify-end mt-[1.25rem] gap-4">
                    <div>
                      <Button type="submit" text="Preview " />
                    </div>
                    <div>
                      <Button type="button" text="Clear" />
                    </div>
                  </div>
                </div>
              </Form>
            );
          }}
        </Formik>

        {openModal && (
          <PredefinedModal
            OPENPOPUP={openModal}
            CONTENT={requestBookTableData()}
            Header={"Preview Request books"}
            MAXWIDTH={1400}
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
// export default RequestMultipleBooks;

const mapStateToProps = ({ action }, props) => ({
  action,
});

export default connect(mapStateToProps)(RequestMultipleBooks);
