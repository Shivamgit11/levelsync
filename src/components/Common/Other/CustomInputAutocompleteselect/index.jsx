import { useEffect, useState } from "react";
import { Autocomplete, TextField } from "@mui/material";
import { ErrorMessage, Field } from "formik";
import TextError from "../../Controls/Errors";

const CustomInputAutocompleteSelect = ({
  label,
  name,
  onChange,
  options = [],
  placeholdervalue,
  onSelect,
  input,
  optionlablename = "label",
  inputvaluedata,
  optionlablevalue = "key",
  multiple = false,
  RefreshValue = false,
  selectedValue = [],
  isAddition = true,
  isrequired,
  handleAddition,
  showError = true,
  Err = undefined,
}) => {
  const [inputVal, setInputValue] = useState(inputvaluedata || "");
  const [selectedVal, setSelectedVal] = useState(selectedValue);

  const handleChange = (e) => {
    const value = e.target.value;
    onChange(value);
    setInputValue(value);
  };
  useEffect(() => {
    if (!RefreshValue) return;
    setInputValue("");
    // setSelectedVal(selectedValue);
    setSelectedVal({});
  }, [RefreshValue]);

  return (
    <div>
      <Field name={name}>
        {({ field, form }) => (
          <div className="">
            <div className="relative z-0 w-full group  ">
              <label htmlFor={`${name}-autocomplete`} className="inputlabeldesing capitalize">
                {label} {isrequired && <span className="red_icon">*</span>}
              </label>
              <div className="flex gap-1">
                <div className="w-[90%]">
                  {" "}
                  <Autocomplete
                    multiple={multiple}
                    id={`${name}-autocomplete`}
                    options={options}
                    getOptionLabel={(option) => option?.[optionlablename] || ""}
                    onChange={(e, val) => {
                      setSelectedVal(val);
                      if (multiple) {
                        form.setFieldValue(
                          name,
                          val.map((v) => v[optionlablename])
                        );
                      } else {
                        form.setFieldValue(name, val?.[optionlablename] || "");
                      }
                      setInputValue(val?.[optionlablename] || "");
                      if (onSelect) {
                        onSelect(val);
                      }
                    }}
                    value={selectedVal}
                    renderInput={(params) => (
                      <div ref={params.InputProps.ref}>
                        <input
                          type="text"
                          {...params.inputProps}
                          name={name}
                          value={inputVal}
                          onChange={handleChange}
                          placeholder={placeholdervalue}
                          className="inputmaindesing"
                        />
                      </div>
                    )}
                    onInputChange={(event, newValue) => {
                      // Handle input change here if needed
                    }}
                  />
                </div>
                <div
                  className="addition_button w-[10%] text-center flex justify-center items-center cursor-pointer rounded-[5px]"
                  onClick={handleAddition}
                >
                  +
                </div>
              </div>
              {showError ? (
                <ErrorMessage component={TextError} name={name} />
              ) : (
                <div className="error">{Err}</div>
              )}{" "}
            </div>
          </div>
        )}
      </Field>
    </div>
  );
};

export default CustomInputAutocompleteSelect;
