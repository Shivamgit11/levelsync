import React, { useState } from "react";
import { Formik, Form } from "formik";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import * as Yup from "yup";
import { addBookOptions } from "./ActionHelpers";
import Loader from "../../components/Common/Loader";
import { addBook } from "../../utils/Services/apifunction";
import { getAutoSuggestDataForAddBook } from "../../utils/Services/apifunction";
import useSearch from "../../utils/CustomHooks/useSearch";
import { GET_AUTOSUGGESTDATA_FOR_ADDBOOK } from "../../utils/Services/apiroutes";
import { toast } from "react-toastify";

const AssignMeeting = () => {
  const [loading, setLoading] = useState(false);
  const [selectedData, setSelectedData] = useState();
  const [
    options,
    setOpionsParams,
    setUrl,
    params,
    metaData,
    loading2,
    setLoading2,
    setData,
  ] = useSearch(GET_AUTOSUGGESTDATA_FOR_ADDBOOK, null, "post");

  const schema = Yup.object().shape({
    formData: Yup.object().shape({
      isbn: Yup.string()
        .min(13, "ISBN must be at least 13 digits")
        .required("ISBN is required"), // author: Yup.string().required("Author is required"),
      edition: Yup.number()
        .min(2, "Edition must be at least 2")
        .required("Edition is required"),

      // edition: Yup.string().required("Edition is required"),
      // price: Yup.string().required("Price is required"),
      // umc: Yup.string().required("UMC is required"),
      // netprice: Yup.string().required("Net Price is required"),
      // pubDate: Yup.string().required("Publication Date is required"),
      // bookCategory: Yup.string().required("Book Category is required"),
      // major: Yup.string().required("Major is required"),
      // minor: Yup.string().required("Minor is required"),
      // level1: Yup.string().required("Level 1 is required"),
      // level2: Yup.string().required("Level 2 is required"),
      // level3: Yup.string().required("Level 3 is required"),
      // level4: Yup.string().required("Level 4 is required"),
      // isEbook: Yup.boolean().required(
      //   "Please specify if it is an Ebook or not"
      // ),
      // isPrintBook: Yup.boolean().required(
      //   "Please specify if it is a Print Book or not"
      // ),
      // isMt: Yup.boolean().required("Please specify if it is Mt or not"),
      // isCui: Yup.boolean().required("Please specify if it is Cui or not"),
      // isBundle: Yup.boolean().required(
      //   "Please specify if it is a Bundle or not"
      // ),
      // isCnow: Yup.boolean().required("Please specify if it is Cnow or not"),
      // isWa: Yup.boolean().required("Please specify if it is Wa or not"),
    }),
  });
  const handle = async (values, { resetForm }) => {
    setLoading(true);
    try {
      let new_data = {
        ...values?.formData,
        isEbook: values?.formData?.isEbook ? "Y" : "N",
        isPrintBook: values?.formData?.isPrintBook ? "Y" : "N",
        isMt: values?.formData?.isMt ? "Y" : "N",
        isCui: values?.formData?.isCui ? "Y" : "N",
        isBundle: values?.formData?.isBundle ? "Y" : "N",
        isCnow: values?.formData?.isCnow ? "Y" : "N",
        isWa: values?.formData?.isWa ? "Y" : "N",
        isSuccessor: values?.formData?.isSuccessor ? "Y" : "N",
        bookCategory: selectedData?.bookCategory?.id ?? "",
        level1: selectedData?.level1?.id ?? "",
        level2: selectedData?.level2?.id ?? "",
        level3: selectedData?.level3?.id ?? "",
        level4: selectedData?.level4?.id ?? "",
        major: selectedData?.major?.id ?? "",
        minor: selectedData?.minor?.id ?? "",
      };
      const result = await addBook(new_data);
      if (result) {
        toast.success(result?.message);
        setLoading(false);
        resetForm();
      } else {
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
    }
  };
  const handleChangeAuto = (value, name) => {
    setOpionsParams({ getThese: name, q: value });
  };

  return (
    <>
      <div className="">
        <Formik
          initialValues={{
            formData: {
              isbn: "",
              author: "",
              title: "",
              edition: "",
              price: "",
              umc: "",
              netprice: "",
              pubDate: "",
              bookCategory: "",
              major: "",
              minor: "",
              level1: "",
              level2: "",
              level3: "",
              level4: "",
              isEbook: false,
              isPrintBook: false,
              isMt: false,
              isCui: false,
              isBundle: false,
              isCnow: false,
              isWa: false,
            },
          }}
          onSubmit={handle}
          validationSchema={schema}
        >
          {(formik) => {
            return (
              <Form className="form_default">
                {/* <Loader loading={loading} /> */}
                <div>
                  <FormikControl control="SimpleHeading" title="Add Book" />
                </div>

                <div
                  className={`grid grid-cols-2 lg:grid-cols-4 gap-[1rem] mb-[1.25rem]`}
                >
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"ISBN Number"}
                      name="formData.isbn"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Author"}
                      name="formData.author"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Book Title"}
                      name="formData.title"
                      type={"text"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Edition"}
                      name="formData.edition"
                      type={"number"}
                    />
                  </div>

                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Price ₹"}
                      name="formData.price"
                      type={"number"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={" UMC ₹"}
                      name="formData.umc"
                      type={"number"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Net Price"}
                      name="formData.netprice"
                      type={"number"}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="InputLabel"
                      label={"Date Of Publishing"}
                      name="formData.pubDate"
                      type={"date"}
                    />
                  </div>
                  <div>
                    {/* <FormikControl
                      control="InputLabel"
                      label={"Book Category"}
                      name="formData.bookCategory"
                      type={"text"}
                    /> */}
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Book Category"}
                      name="formData.bookCategory"
                      type={"text"}
                      options={options?.map((item) => ({
                        id: item?.id,
                        label: item?.code,
                        value: item?.code,
                      }))}
                      optionlablename={"label"}
                      optionlablevalue={"id"}
                      onChange={(val) => handleChangeAuto(val, "book_cat")}
                      onSelect={(value) => {
                        setData([]);
                        setSelectedData((prev) => ({
                          ...prev,
                          bookCategory: value,
                        }));
                      }}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Major"}
                      name="formData.major"
                      type={"text"}
                      options={options?.map((item) => ({
                        id: item?.id,
                        label: item?.code,
                        value: item?.code,
                      }))}
                      optionlablename={"label"}
                      optionlablevalue={"id"}
                      onChange={(val) => handleChangeAuto(val, "major")}
                      onSelect={(value) => {
                        setData([]);
                        setSelectedData((prev) => ({
                          ...prev,
                          major: value,
                        }));
                      }}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Minor"}
                      name="formData.minor"
                      type={"text"}
                      optionlablename={"label"}
                      optionlablevalue={"id"}
                      options={options?.map((item) => ({
                        id: item?.id,
                        label: item?.code,
                        value: item?.code,
                      }))}
                      onChange={(val) => handleChangeAuto(val, "minor")}
                      onSelect={(value) => {
                        setData([]);
                        setSelectedData((prev) => ({
                          ...prev,
                          minor: value,
                        }));
                      }}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Level1"}
                      name="formData.level1"
                      type={"text"}
                      optionlablename={"label"}
                      optionlablevalue={"id"}
                      options={options?.map((item) => ({
                        id: item?.id,
                        label: item?.code,
                        value: item?.code,
                      }))}
                      onChange={(val) => handleChangeAuto(val, "level1")}
                      onSelect={(value) => {
                        setData([]);
                        setSelectedData((prev) => ({
                          ...prev,
                          level1: value,
                        }));
                      }}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Level2"}
                      name="formData.level2"
                      type={"text"}
                      optionlablename={"label"}
                      optionlablevalue={"id"}
                      options={options?.map((item) => ({
                        id: item?.id,
                        label: item?.code,
                        value: item?.code,
                      }))}
                      onChange={(val) => handleChangeAuto(val, "level2")}
                      onSelect={(value) => {
                        setData([]);
                        setSelectedData((prev) => ({
                          ...prev,
                          level2: value,
                        }));
                      }}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Level3"}
                      name="formData.level3"
                      type={"text"}
                      optionlablename={"label"}
                      optionlablevalue={"id"}
                      options={options?.map((item) => ({
                        id: item?.id,
                        label: item?.code,
                        value: item?.code,
                      }))}
                      onChange={(val) => handleChangeAuto(val, "level3")}
                      onSelect={(value) => {
                        setData([]);
                        setSelectedData((prev) => ({
                          ...prev,
                          level3: value,
                        }));
                      }}
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="CustomInputAutocomplete"
                      label={"Level4"}
                      name="formData.level4"
                      type={"text"}
                      optionlablename={"label"}
                      optionlablevalue={"id"}
                      options={options?.map((item) => ({
                        id: item?.id,
                        label: item?.code,
                        value: item?.code,
                      }))}
                      onChange={(val) => handleChangeAuto(val, "level4")}
                      onSelect={(value) => {
                        setData([]);
                        setSelectedData((prev) => ({
                          ...prev,
                          level4: value,
                        }));
                      }}
                    />
                  </div>
                </div>
                <div
                  className={`grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-[1rem]`}
                >
                  <div>
                    <FormikControl
                      control="Checkbox"
                      label={"Ebook"}
                      name="formData.isEbook"
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="Checkbox"
                      label={"Print Book"}
                      name="formData.isPrintBook"
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="Checkbox"
                      label={"MT"}
                      name="formData.isMt"
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="Checkbox"
                      label={"CUI"}
                      name="formData.isCui"
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="Checkbox"
                      label={"Bundal"}
                      name="formData.isBundle"
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="Checkbox"
                      label={"CNOW"}
                      name="formData.isCnow"
                    />
                  </div>
                  <div>
                    <FormikControl
                      control="Checkbox"
                      label={"WA"}
                      name="formData.isWa"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <div>
                    <FormikControl
                      control="Checkbox"
                      label={"Mark As Successor"}
                      name="formData.isSuccessor"
                    />
                  </div>
                </div>
                {formik.values.formData?.isSuccessor && (
                  <div className="mt-4 grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-[1rem]">
                    <div>
                      {/* <FormikControl
                        control="InputLabel"
                        label={"Predecessor Book ISBN"}
                        name="formData.predecessor"
                        type={"text"}
                      /> */}

                      <FormikControl
                        control="CustomInputAutocomplete"
                        label={"Predecessor Book ISBN"}
                        name="formData.predecessor"
                        type={"text"}
                        optionlablename={"label"}
                        optionlablevalue={"id"}
                        options={options?.map((item) => ({
                          id: item?.id,
                          label: item?.title,
                          value: item?.title,
                        }))}
                        onChange={(val) =>
                          handleChangeAuto(val, "bookCriteria")
                        }
                        onSelect={(value) => {
                          setData([]);
                          setSelectedData((prev) => ({
                            ...prev,
                            predecessor: value,
                          }));
                        }}
                      />
                    </div>
                    <div className="mt-8">
                      <FormikControl
                        control="Checkbox"
                        label={"Mark This Predecessor Out Of Print"}
                        name="formData.isPredecessorOutOfPrint"
                      />
                    </div>
                  </div>
                )}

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
                    <Button type="button" text="Clear" disabled={loading} />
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

export default AssignMeeting;
