import React from "react";
import { Field, ErrorMessage } from "formik";
import TextError from "../Errors";

function Radio({
  name,
  isChecked,
  value,
  label,
  setfield,
  checked,
  IsAttached = false,
  ...rest
}) {
  const handle = (e) => {
    if (IsAttached) {
      setfield((pre) => ({
        [e.target.name]: e.target.value,
      }));
    } else {
      setfield((pre) => ({
        ...pre,
        [e.target.name]: e.target.value,
      }));
    }
  };


  return (
    <Field name={name}>
      {({ field, form }) => (
        <div className="row">
          <div className="flex items-center">
            <input
              className="mx-2"
              type="radio"
              name={name}
              value={value}
              id={value}
              checked={checked}
              onChange={handle}
            />
            <label
              htmlFor={name}
              style={{
                marginBottom: "0px",
              }}
              className="capitalize"
            >
              {label}
            </label>
          </div>
          <ErrorMessage component={TextError} name={name} />
        </div>
      )}
    </Field>
  );
}

export default Radio;
