import React from "react";
import { Field, ErrorMessage } from "formik";
import TextError from "../Errors";

function Checkbox(props) {
  const { name, label, onChange, isrequired, ...rest } = props;

  return (
    <Field name={name}>
      {({ field, form }) => (
        <div className="row">
          <div className="flex items-center">
            <input
              className="mx-2"
              type="checkbox"
              id={name}
              onChange={(e) => {
                const isChecked = !field.value;
                form.setFieldValue(name, isChecked);
                if (onChange) {
                  onChange(e);
                }
              }}
              checked={field.value}
              {...rest}
            />
            <label htmlFor={name}  className="capitalize">{label}</label>
          </div>
          <ErrorMessage component={TextError} name={name} />
        </div>
      )}
    </Field>
  );
}

export default Checkbox;
