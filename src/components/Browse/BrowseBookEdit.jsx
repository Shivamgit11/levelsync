import React, { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import * as Yup from "yup";
import Loader from "../../components/Common/Loader";
import { EDITBOOKAPI, addBook } from "../../utils/Services/apifunction";
import { getAutoSuggestDataForAddBook } from "../../utils/Services/apifunction";
import { useLocation, useNavigate } from "react-router-dom";
import useSearch from "../../utils/CustomHooks/useSearch";
import { GETBOOKDATABYID } from "../../utils/Services/apiroutes";
import { toast } from "react-toastify";
import { millisecondsToYyyyMmDd } from "../../utils/Utils";
import { GET_AUTOSUGGESTDATA_FOR_ADDBOOK } from "../../utils/Services/apiroutes";

const EditBook = () => {
  const location = useLocation();

  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(GETBOOKDATABYID, { id: location.state?.id });
  const [
    options,
    setOpionsParams,
    setUrl2,
    params2,
    metaData2,
    loading2,
    setLoading2,
    setData,
  ] = useSearch(GET_AUTOSUGGESTDATA_FOR_ADDBOOK, location.state?.id, "post");
  const [selectedValue, setselectedValue] = useState({});
  const navTo = useNavigate();

  const schema = Yup.object().shape({
    formData: Yup.object().shape({
      isbn: Yup.string().required("ISBN is required"),
      author: Yup.string().required("Author is required"),
      title: Yup.string().required("Title is required"),
      edition: Yup.string().required("Edition is required"),
      price: Yup.string().required("Price is required"),
      umc: Yup.string().required("UMC is required"),
      netprice: Yup.string().required("Net Price is required"),
      pubDate: Yup.string().required("Publication Date is required"),
      bookCategory: Yup.string().required("Book Category is required"),
      major: Yup.string().required("Major is required"),
      minor: Yup.string().required("Minor is required"),
      level1: Yup.string().required("Level 1 is required"),
      level2: Yup.string().required("Level 2 is required"),
      level3: Yup.string().required("Level 3 is required"),
      level4: Yup.string().required("Level 4 is required"),
      isEbook: Yup.boolean().required(
        "Please specify if it is an Ebook or not"
      ),
      isPrintBook: Yup.boolean().required(
        "Please specify if it is a Print Book or not"
      ),
      isMt: Yup.boolean().required("Please specify if it is Mt or not"),
      isCui: Yup.boolean().required("Please specify if it is Cui or not"),
      isBundle: Yup.boolean().required(
        "Please specify if it is a Bundle or not"
      ),
      isCnow: Yup.boolean().required("Please specify if it is Cnow or not"),
      isWa: Yup.boolean().required("Please specify if it is Wa or not"),
    }),
  });
  const handle = async (values, { resetForm }) => {
    const data = {
      ...values?.formData,
      bookID: values?.formData?.bookId,
      major: selectedValue?.major?.id ?? values?.formData?.major,
      minor: selectedValue?.minor?.id ?? values?.formData?.minor,
      level1: selectedValue?.level1?.id ?? values?.formData?.level1,
      level2: selectedValue?.level2?.id ?? values?.formData?.level2,
      level3: selectedValue?.level3?.id ?? values?.formData?.level3,
      level4: selectedValue?.level4?.id ?? values?.formData?.level4,
    };
    setLoading(true);
    try {
      const result = await EDITBOOKAPI(data);
      if (result) {
        setLoading(false);
        toast.success(result?.message);
        navTo(-1);
        resetForm();
      } else {
        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
      toast.error(e.message);
    }
  };

  const handleChangeAuto = (value, name) => {
    setOpionsParams({ getThese: name, q: value });
  };

  return (
    <>
      {/* <Loader loading={!data[0]} /> */}
      {data[0] && (
        <div className="">
          <Formik
            initialValues={{
              formData: {
                ...data[0],
                pubDate: millisecondsToYyyyMmDd(data[0].pubDate),
              },
            }}
            onSubmit={handle}
            // validationSchema={schema}
          >
            {(formik) => {
              return (
                <Form className="form_default">
                  <Loader loading={loading} />
                  <div>
                    <FormikControl control="SimpleHeading" title="Edit Book" />
                  </div>

                  <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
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
                        type={"text"}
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
                      <FormikControl
                        control="InputLabel"
                        label={"Book Category"}
                        name="formData.bookCategory"
                        type={"text"}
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
                        inputvaluedata={formik.values.formData?.majorName}
                        onChange={(val) => handleChangeAuto(val, "major")}
                        onSelect={(value) => {
                          setselectedValue((prev) => ({
                            ...prev,
                            major: value,
                          }));
                          setData([]);
                        }}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="CustomInputAutocomplete"
                        label={"Minor"}
                        name="formData.minor"
                        type={"text"}
                        options={options?.map((item) => ({
                          id: item?.id,
                          label: item?.code,
                          value: item?.code,
                        }))}
                        optionlablename={"label"}
                        optionlablevalue={"id"}
                        inputvaluedata={formik.values.formData?.minorName}
                        onChange={(val) => handleChangeAuto(val, "minor")}
                        onSelect={(value) => {
                          setselectedValue((prev) => ({
                            ...prev,
                            minor: value,
                          }));
                          setData([]);
                        }}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="CustomInputAutocomplete"
                        label={"Level1"}
                        name="formData.level1"
                        type={"text"}
                        options={options?.map((item) => ({
                          id: item?.id,
                          label: item?.code,
                          value: item?.code,
                        }))}
                        optionlablename={"label"}
                        optionlablevalue={"id"}
                        inputvaluedata={formik.values.formData?.level1Name}
                        onChange={(val) => handleChangeAuto(val, "level1")}
                        onSelect={(value) => {
                          setselectedValue((prev) => ({
                            ...prev,
                            level1: value,
                          }));
                          setData([]);
                        }}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="CustomInputAutocomplete"
                        label={"Level2"}
                        name="formData.level2"
                        type={"text"}
                        options={options?.map((item) => ({
                          id: item?.id,
                          label: item?.code,
                          value: item?.code,
                        }))}
                        optionlablename={"label"}
                        optionlablevalue={"id"}
                        inputvaluedata={formik.values.formData?.level2Name}
                        onChange={(val) => handleChangeAuto(val, "level2")}
                        onSelect={(value) => {
                          setselectedValue((prev) => ({
                            ...prev,
                            level2: value,
                          }));
                          setData([]);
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
                        inputvaluedata={formik.values.formData?.level3Name}
                        options={options?.map((item) => ({
                          id: item?.id,
                          label: item?.code,
                          value: item?.code,
                        }))}
                        onChange={(val) => handleChangeAuto(val, "level3")}
                        onSelect={(value) => {
                          setselectedValue((prev) => ({
                            ...prev,
                            level3: value,
                          }));
                          setData([]);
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
                        inputvaluedata={formik.values.formData?.level4Name}
                        options={options?.map((item) => ({
                          id: item?.id,
                          label: item?.code,
                          value: item?.code,
                        }))}
                        onChange={(val) => handleChangeAuto(val, "level4")}
                        onSelect={(value) => {
                          setselectedValue((prev) => ({
                            ...prev,
                            level4: value,
                          }));
                          setData([]);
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
                        isChecked={formik.values.formData?.isEbook}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="Checkbox"
                        label={"Print Book"}
                        name="formData.isPrintBook"
                        isChecked={formik.values.formData?.isPrintBook}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="Checkbox"
                        label={"MT"}
                        name="formData.isMt"
                        isChecked={formik.values.formData?.isMt}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="Checkbox"
                        label={"CUI"}
                        name="formData.isCui"
                        isChecked={formik.values.formData?.isCui}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="Checkbox"
                        label={"Bundal"}
                        name="formData.isBundle"
                        isChecked={formik.values.formData?.isBundle}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="Checkbox"
                        label={"CNOW"}
                        name="formData.isCnow"
                        isChecked={formik.values.formData?.isCnow}
                      />
                    </div>
                    <div>
                      <FormikControl
                        control="Checkbox"
                        label={"WA"}
                        name="formData.isWa"
                        isChecked={formik.values.formData?.isWa}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end mt-[1.25rem] gap-4">
                    <div>
                      <Button type="submit" text="Save changes" />
                    </div>
                    <div onClick={() => navTo(-1)}>
                      <Button type="button" text="Go back" />
                    </div>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      )}
    </>
  );
};

export default EditBook;
