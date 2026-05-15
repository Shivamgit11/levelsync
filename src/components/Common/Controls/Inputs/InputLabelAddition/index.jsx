import React from "react";
import { Field, ErrorMessage } from "formik";
import TextError from "../../Errors";

function InputLableAddition(props) {
  const {
    name,
    defaultValue,
    placeholder,
    type,
    value,
    label,
    handleAddition,
    ...rest
  } = props;

  return (
    <Field name={name}>
      {({ field, form }) => (
        <div className="block">
          {label && <label className="capitalize">{label}</label>}

          <div className="flex gap-2">
            <div className="w-[90%]">
              <input
                name={name}
                type={type}
                placeholder={placeholder}
                {...rest}
                {...field}
              />
            </div>
            <div
              className="addition_button w-[10%] text-center flex justify-center items-center cursor-pointer rounded-[5px]"
              onClick={handleAddition}
            >
              +
            </div>
          </div>

          <ErrorMessage component={TextError} name={name} />
        </div>
      )}
    </Field>
  );
}

export default InputLableAddition;
