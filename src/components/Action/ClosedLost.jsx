import React, { useEffect, useState } from "react";
import { Formik, Form, FieldArray } from "formik";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import * as Yup from "yup";
import {
  ADD_CALL_CLOSED_LOST,
  GETSEARCH,
} from "../../utils/Services/apiroutes";
import { COMMON_API_POST_FUNCTION } from "../../utils/Services/apifunction";
import { toast } from "react-toastify";

const ClosedLost = ({ Data, HandleClose, cspId }) => {
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState({});
  const [selectedMultipleValue, setSelectedMultipleValue] = useState({});
  const [selected, setSelected] = useState({ publishername: [] });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const _data = selected?.publishername?.map((item, index) => ({
        publisherId: item?.id,
        publisherName: item?.publisherName,
        cspId: cspId,
        bookId: Data[index]?.bookId,
      }));
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: ADD_CALL_CLOSED_LOST,
        Type: "body",
        Data: _data,
      });

      if (result?.res) {
        setLoading(false);
        toast.success(result?.res?.message);
        HandleClose();
      }

      // resetForm();
    } catch (error) {
      console.error("Error during submission:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeAuto = async (field, value) => {
    if (value?.length >= 3) {
      setSelectedMultipleValue((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const validationSchema = Yup.object().shape({
    formData: Yup.array().of(
      Yup.object().shape({
        titlePromoted: Yup.string().required("Title Promoted is required"),
        Publisher: Yup.string().required("Publisher is required"),
      })
    ),
  });

  useEffect(() => {
    const fetchData = async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const searchTerm = selectedMultipleValue[firstKey];
      if (searchTerm) {
        try {
          const result = await COMMON_API_POST_FUNCTION({
            UrlPath: GETSEARCH,
            Type: "body",
            Data: { getThese: "publisher", q: searchTerm },
          });
          setOptions((prevOptions) => ({
            ...prevOptions,
            [firstKey]: result?.res?.object ?? [],
          }));
        } catch (error) {
          console.error("Error fetching options:", error);
        }
      }
    };

    if (Object.keys(selectedMultipleValue).length > 0) {
      const debounce = setTimeout(fetchData, 1000);
      return () => clearTimeout(debounce);
    }
  }, [selectedMultipleValue]);

  return (
    <div>
      <Formik
        initialValues={{
          formData: Data?.length
            ? Data.map((item) => ({
                titlePromoted: item?.title || "",
                Publisher: "",
              }))
            : [],
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ values, errors, touched, setFieldValue }) => (
          <Form className="form_default">
            <FieldArray name="formData">
              {() => (
                <div className="max-h-[50vh] overflow-auto">
                  {values.formData.map((_, index) => (
                    <div
                      className="grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 gap-[1rem] mb-[1rem]"
                      key={index}
                    >
                      {/* Title Promoted Field */}
                      <div>
                        <FormikControl
                          control="InputLabel"
                          label="Title Promoted"
                          name={`formData[${index}].titlePromoted`}
                          isrequired
                        />
                      </div>

                      {/* Publisher Field */}
                      <div>
                        <FormikControl
                          control="CustomInputAutocomplete"
                          label="Publisher"
                          name={`formData[${index}].Publisher`}
                          options={options?.publishe}
                          optionlablename={"publisherName"}
                          optionlablevalue={"id"}
                          placeholdervalue="Search Publisher"
                          onChange={(value) =>
                            handleChangeAuto("publishe", value)
                          }
                          onSelect={(value) => {
                            setSelected((prevOptions) => {
                              const updatedTitlePromoted = [
                                ...prevOptions.publishername,
                              ];
                              updatedTitlePromoted[index] = value;

                              return {
                                ...prevOptions,
                                publishername: updatedTitlePromoted,
                              };
                            });
                          }}
                          isrequired
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </FieldArray>

            {/* Submit Button */}
            <div className="w-[100%] text-end">
              <Button
                type="submit"
                text="Submit"
                loading={loading}
                disabled={loading}
              />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ClosedLost;
