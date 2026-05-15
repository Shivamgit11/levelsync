import React, { Fragment, useState } from "react";
import { ActionLevelFormData, ActionLevelFormData2 } from "./ActionHelpers";
import FormElement from "../Common/Formelement";
import { ActionAddLevel } from "../../utils/Services/apifunction";
import { toast } from "react-toastify";
import SpinnerLoader from "../Common/Spinner";

const ActionLevel = () => {
  const [formdetails, setformdetails] = useState();
  const [formdetailsradion, setformdetailsradio] = useState();
  const [loading, setloading] = useState(false);

  const SaveCourseHandler = async (e) => {
    e.preventDefault();
    try {
      setloading(true);
      const data = {
        key: Object.keys(formdetailsradion)[0],
        code: formdetails?.actiondepartment,
        description: formdetails?.actiondescription,
      };

      const result = await ActionAddLevel(data);
      if (result?.status) {
        setloading(false);

        toast.success(result?.message);
        setformdetails();
        setformdetailsradio();
      }
    } catch (err) {
      setloading(false);

      toast.error("something went wrong");
    }
  };
  return (
    <Fragment>
      <div className="">
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Add Level
        </h1>
        <div className="bg-gray-200 p-8">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-[1rem]">
            {ActionLevelFormData?.map((item, index) => (
              <div className="flex items-center mb-4" key={index}>
                <input
                  type="radio"
                  id={`radio-${index}`}
                  name="radioGroup" // Ensure all radio buttons have the same 'name' to form a group
                  className="form-radio h-5 w-5 text-blue-500 cursor-pointer"
                  onChange={(e) =>
                    setformdetailsradio({
                      [item?.name]: e.target.value, // Corrected to e.target.value
                    })
                  }
                />
                <label
                  htmlFor={`radio-${index}`}
                  className="ml-2 text-gray-700"
                >
                  {item?.label}
                </label>
              </div>
            ))}
          </div>
          <div className="grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 gap-[1rem]">
            {ActionLevelFormData2?.map((item) => {
              return (
                <FormElement
                  key={item.name}
                  label={item?.label}
                  type={item?.type}
                  placeholdervalue={item?.placeholder}
                  Name={item.name}
                  value={(formdetails && formdetails[item?.name]) || ""}
                  onchange={(e) => {
                    setformdetails((prev) => ({
                      ...prev,
                      [e.target.name]: e.target.value,
                    }));
                  }}
                  optionvalue={item?.options || []}
                  selectvalue={item?.selectvalue ?? "name"}
                />
              );
            })}
          </div>
          <div className="flex justify-end mt-[1.25rem] gap-4">
            <button className="normalbuttondesing" onClick={SaveCourseHandler}>
              {loading && (
                <SpinnerLoader IsFormButton={true} loading={loading} />
              )}{" "}
              Save
            </button>

            <button
              className="normalbuttondesing"
              onClick={() => setformdetails()}
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default ActionLevel;
