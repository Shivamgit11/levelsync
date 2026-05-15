import React, { useState } from "react";
import { Field, ErrorMessage } from "formik";
import TextError from "../Errors";

function SelectBox(props) {
  const {
    name,
    prevalue,
    placeholder,
    options,
    disabled,
    multi,
    label,
    getselectvalue,
    showSelect = true,
    isrequired,
    optionLabelName = "label",
    optionsLabelValue = "id",
    ...rest
  } = props;
  return (
    <div>
      <Field name={name}>
        {({ field, form }) => (
          <div className="relative z-0 w-full  group">
            <label htmlFor={name} className="capitalize">
              {label} {isrequired && <span className="red_icon">*</span>}
            </label>
            <select
              id={name}
              name={name}
              value={field.value} // Use field.value to set the selected value
              autofocus={true}
              onChange={(event) => {
                const selectedValue = event.target.value;
                const item = options?.find(
                  (option) =>
                    Number(option?.[optionsLabelValue]) ===
                    Number(selectedValue)
                );
                const item2 = options?.find(
                  (option) => option?.[optionsLabelValue] === selectedValue
                );

                form.setFieldValue(name, selectedValue);
                getselectvalue && getselectvalue(item ? item : item2);
                rest?.onSelect && rest?.onSelect(selectedValue);
              }}
              disabled={disabled}
              className={`block py-2.5 px-4 w-full text-sm text-gray-500 bg-[white]  selectdesingcomponent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer `}
            >
              {showSelect && <option>Select</option>}

              {options &&
                options?.map((item, index) => (
                  <option
                    key={index}
                    value={item?.[optionsLabelValue]} // Use value to set the option value
                    className="peer-focus:font-medium duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                  >
                    {item?.[optionLabelName]}
                  </option>
                ))}
            </select>
            <ErrorMessage component={TextError} name={name} />
          </div>
        )}
      </Field>
    </div>
  );
}

export default SelectBox;
