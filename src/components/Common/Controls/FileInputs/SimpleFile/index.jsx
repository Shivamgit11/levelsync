import React from "react";
import { Field, ErrorMessage } from "formik";
import TextError from "../../Errors";

function SimpleFile(props) {
  const { name, defaultValue, placeholder, value, label, setfield, ...rest } =
    props;
  const handleFile = (e) => {
    setfield(e.target.files[0]);
  };

  return (
    <Field name={name}>
      {({ field, form }) => (
        <div className="block">
          {label && <label className="capitalize">{label}</label>}
          <input
            name={name}
            type={"file"}
            placeholder={placeholder}
            onChange={handleFile}
            {...rest}
          />
          <ErrorMessage component={TextError} name={name} />
        </div>
      )}
    </Field>
  );
}

export default SimpleFile;
