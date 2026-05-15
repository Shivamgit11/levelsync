import React from "react";
import { Field, ErrorMessage } from "formik";
import TextError from "../../Errors";

function index(props) {
  const {
    name,
    defaultValue,
    placeholder,
    type,
    value,
    Mindate,
    label,
    isrequired,
    inputvaluedata = "",
    showError = true,
    onChange,
    Err = undefined,
    AutoFocus = false,
    onChangeVal,
    ...rest
  } = props;
  const formattedMinDate = Mindate ? Mindate.toISOString().slice(0, 7) : "";

  return (
    <Field name={name}>
      {({ field, form }) => (
        <div className="block">
          {label && (
            <label className="capitalize">
              {label}
              {isrequired && <span className="red_icon">*</span>}
            </label>
          )}
          <input
            name={name}
            type={type}
            placeholder={placeholder}
            autoFocus={AutoFocus}
            min={formattedMinDate}
            onChange={(e) => onChangeVal && onChangeVal(e.target.value)} // Placeholder for onChange function
            {...rest}
            {...field}
          />
          {showError ? (
            <ErrorMessage component={TextError} name={name} />
          ) : (
            <div className="error">{Err}</div>
          )}
        </div>
      )}
    </Field>
  );
}

export default index;
