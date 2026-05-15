import React, { useEffect, useState } from "react";
import SimpleHeading from "../Common/Controls/Headings/SimpleHeading";
import { Form, Formik } from "formik";
import FormControl from "../Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction";
import {
  GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
  GET_PERTICULAR_BROWSE_INVENTORY,
  UPDATE_BROWSE_INVENTORY,
} from "../../utils/Services/apiroutes";
import Loader from "../Common/Loader";
import * as Yup from "yup";
import { toast } from "react-toastify";

const BrowseUpdateInventory = ({ Data, HandleCLose }) => {
  const [formdata, setformdata] = useState();
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const [options, setoptions] = useState();
  const [loading, setisloading] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setisloading(true);
      const sendablevalue = values?.formData?.filter(
        (item) => item?.giventoValue?.instId
      );
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: UPDATE_BROWSE_INVENTORY,
        Type: "body",
        Data: {
          bookId: sendablevalue?.map((item) => Number(formdata?.bookId)),
          inventId: sendablevalue?.map((item) => Number(formdata?.invId)),
          profId: sendablevalue?.map((item) =>
            Number(item?.giventoValue?.profId)
          ),
        },
      });

      if (result) {
        setisloading(false);
        toast.success(result?.message);
        HandleCLose("done");
      }
    } catch (err) {
      setisloading(false);
      console.error(err);
    }
  };

  const handleChangeAuto = async (data, name) => {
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
      if (firstKey === "designation") return;
      if (firstValue) {
        const endpoints = {
          givento: GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
        };

        try {
          const new_data = { getThese: "profAsperseacrh", q: firstValue };
          const result = await COMMON_API_POST_FUNCTION({
            UrlPath: endpoints[firstKey],
            Type: "body",
            Data: new_data,
          });
          setoptions((prevOptions) => ({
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

  useEffect(() => {
    (async () => {
      try {
        const result = await COMMON_API_GET_FUNCTION({
          UrlPath: `${GET_PERTICULAR_BROWSE_INVENTORY}${Data?.invId}`,
          ISRETURNABLE: false,
        });
        setformdata(result?.object?.[0] ?? result?.object);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  const validationSchema = Yup.object({
    formData: Yup.object({
      givento: Yup.string().required("Professor Name is required"),
    }),
  });

  return (
    <div className="p-[2rem]">
      <SimpleHeading title={"Update Self Inventory"} />
      <div>
        {formdata ? (
          <Formik
            enableReinitialize={true}
            initialValues={{
              formData:
                Number(formdata?.copiesRequested) > 0
                  ? [...Array(Number(formdata?.copiesRequested))].map(() => ({
                      isbn: formdata?.isbn,
                      author: formdata?.author,
                      title: formdata?.title,
                      givento: "",
                    }))
                  : [
                      {
                        isbn: "",
                        author: "",
                        title: "",
                        givento: "",
                      },
                    ],
            }}
            // validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ setFieldValue, values, errors }) => (
              <Form className="form_default">
                {values.formData.map((data, index) => (
                  <div
                    key={index}
                    className={`grid grid-cols-4 gap-[1rem] mb-[1.25rem] border-b pb-4`}
                  >
                    <div>
                      <FormControl
                        control="InputLabel"
                        label={`ISBN `}
                        name={`formData[${index}].isbn`}
                        type={"text"}
                      />
                    </div>
                    <div>
                      <FormControl
                        control="InputLabel"
                        label={`Author `}
                        name={`formData[${index}].author`}
                        type={"text"}
                      />
                    </div>
                    <div>
                      <FormControl
                        control="InputLabel"
                        label={`Title `}
                        name={`formData[${index}].title`}
                        type={"text"}
                      />
                    </div>
                    <div>
                      <FormControl
                        control="CustomInputAutocomplete"
                        label={`Given To `}
                        name={`formData[${index}].givento`}
                        placeholdervalue={"Search Professor Name"}
                        optionlablename={"profName"}
                        optionlablevalue={"profId"}
                        options={options?.givento}
                        onChange={(data) => handleChangeAuto(`givento`, data)}
                        isrequired={true}
                        onSelect={(value) => {
                          setFieldValue(
                            `formData[${index}].giventoValue`,
                            value
                          );
                        }}
                      />
                    </div>
                  </div>
                ))}

                <div className="flex justify-between mt-[1.25rem]">
                  <Button
                    type="button"
                    text="Add Another"
                    click={() => {
                      setFieldValue("formData", [
                        ...values.formData,
                        {
                          isbn: "",
                          author: "",
                          title: "",
                          givento: "",
                        },
                      ]);
                    }}
                  />
                  <div className="flex gap-4">
                    <Button type="submit" text="Save" loading={loading} />
                    <Button
                      type="button"
                      text="Cancel"
                      click={() => {
                        HandleCLose();
                      }}
                    />
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        ) : (
          <p>
            <Loader />
          </p>
        )}
      </div>
    </div>
  );
};

export default BrowseUpdateInventory;
