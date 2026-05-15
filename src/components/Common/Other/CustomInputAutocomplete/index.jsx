import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Autocomplete, TextField } from "@mui/material";
import { ErrorMessage, Field } from "formik";
import TextError from "../../Controls/Errors";
import Select from "react-select";

export const colourStylesgrey = {
  option: (styles, { isFocused }) => {
    return {
      ...styles,
      backgroundColor: isFocused ? "#CDDEFF" : "none",
      color: "rgb(30, 41, 59)",
      borderBottom: "1px solid #CDDEFF",
      zIndex: "999",
      boxShadow: isFocused ? "none" : "none",
      marginTop: "0",
      marginBottom: "0",
      cursor: "pointer",
      textTransform: "capitalize",
      // cursor: "pointer",
    };
  },
  indicatorSeparator: () => {}, // removes the "stick"

  container: (provided) => ({
    ...provided,
    borderColor: "rgb(226, 232, 240)",
    border: "1px solid rgb(226, 232, 240)",
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    borderRadius: "0.25rem",
  }),
  valueContainer: (provided) => ({
    ...provided,
    paddingLeft: "0px",
    borderColor: "rgb(226, 232, 240)",
    overflow: "visible  !important",
    "& div input": {
      backgroundColor: "transparent !important",
      "--tw-ring-color": "#ffffff !important",
      "--tw-ring-shadow": "none !important",
      marginTop: "-10px !important",
    },
  }),
  control: (base) => ({
    ...base,
    border: 0,
    textTransform: "capitalize",
    fontfamily: "GillSansMedium",
    color: "#70747B",
    backgroundColor: "rgb(255, 255, 255) !important",
    boxShadow: "none",
    padding: "2px 5px",
    paddingLeft: "0.5rem",
    minHeight: "32px",
    cursor: "pointer",
    margin: 0,
    // "&:hover": {
    //   color: "#fff",
    //   backgroundColor: "#6A7ABC",
    //   "& svg": {
    //     fill: "#fff",
    //   },
    //   ".css-1wpf0s6": {
    //     color: "white",
    //   },
    // },
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "inherit",
    borderColor: 0,
    padding: "0",
    zIndex: "99",
    "& svg": {
      height: "15px",
      fill: "#70747B",
      "&:hover": {
        fill: "#70747B",
      },
    },
    "&:hover": {
      color: "#fff",
      fill: "#fff",
      "& svg": {
        fill: "#fff",
      },
    },
  }),
  singleValue: (base) => ({
    ...base,
    color: "inherit",
    "&:hover": {
      color: "#FFF",
    },
  }),
  placeholder: (defaultStyles) => {
    return {
      ...defaultStyles,
      color: "rgb(30, 41, 59)",
      fontSize: "0.875rem",
      lineHeight: "1.25rem",
      "&:hover": {
        color: "#fff",
        backgroundColor: "#6A7ABC",
      },
    };
  },
  menu: (defaultStyles) => {
    return {
      ...defaultStyles,
      zIndex: "999999",
    };
  },
  input: (provided) => ({
    ...provided,
    minHeight: "26px",
    height: "26px",
    color: "rgb(30, 41, 59)",
    fontSize: "0.875rem",
    lineHeight: "1.25rem",
    border: "none",
    backgroundColor: "transparent",
    "--tw-ring-color": "#ffffff",
    "--tw-ring-shadow": "none",
    "&:(not)hover": {
      color: "white",
    },
    "&:focus": {
      color: "yellow",
      "--tw-ring-color": "#ffffff",
      "--tw-ring-shadow": "none",
    },
    "&:not(:hover)": {
      color: "black",
    },
  }),
  selectInput: (provided) => ({
    ...provided,
    backgroundColor: "yellow",
  }),
  // input: (base, state) => ({
  //   ...base,
  //   color: '#fff',
  // })
};

const CustomInputAutocomplete = (props) => {
  const {
    label,
    name,
    onChange,
    options,
    placeholdervalue,
    isinputvalue = false,
    onSelect,
    optionlablename = "lable",
    optionlablevalue = "id",
    inputvaluedata,
    multiple,
    AutoFocus = false,
    ismultipleSelect = false,
    isrequired,
    showError = true,
    Err = undefined,
    disabled = false,
    selectedValue = [],
    RefreshValue = false,
    ...rest
  } = props;
  const [inputVal, setInputValue] = useState(inputvaluedata);
  const [selectedVal, setSelectedVal] = useState(selectedValue);

  useEffect(() => {
    setInputValue(inputvaluedata);
  }, [inputvaluedata]);

  const handlechange = (e) => {
    onChange(e.target.value);
    setInputValue(e.target.value);
  };

  // useEffect(() => {
  //   setSelectedVal(selectedValue);
  // }, [selectedValue]);
  useEffect(() => {
    setInputValue(inputvaluedata);
    if (!RefreshValue) return;

    setInputValue(inputvaluedata);
    setSelectedVal(selectedValue);
  }, [RefreshValue]);
  if (ismultipleSelect) {
    return (
      <div>
        <Field name={name}>
          {({ field, form }) => (
            <div className="relative z-0 w-full  group">
              <label htmlFor={name} className="inputlabeldesing capitalize">
                {label}
                {isrequired && <span className="red_icon">*</span>}
              </label>
              <div>
                <Select
                  isMulti={multiple}
                  autoFocus={AutoFocus}
                  name="colors"
                  options={options ?? []} // Fallback to empty array if options is undefined
                  className="basic-multi-select"
                  classNamePrefix="select"
                  styles={colourStylesgrey}
                  value={selectedVal} // Ensure this is an array for multi-select
                  getOptionLabel={(option) =>
                    option[optionlablename] ?? option["label"] ?? ""
                  }
                  getOptionValue={(option) =>
                    option[optionlablevalue] ?? option["value"] ?? ""
                  }
                  onChange={(value) => {
                    setSelectedVal(value); // Set selected value
                    form.setFieldValue(name, value); // Update form field value
                  }}
                  onInputChange={(e) => {
                    onChange && onChange(e); // Call onChange if provided
                  }}
                  menuPlacement="auto"
                />
              </div>

              {/* <div
              onClick={() => {
                setSelectedVal(null); // Clear selected value
                setInputValue(""); // Clear input value
                form.setFieldValue(name, ""); // Reset form field value if needed
              }}
            >
              reset val
            </div> */}

              {showError ? (
                <ErrorMessage component={TextError} name={name} />
              ) : (
                <div className="error">{Err}</div>
              )}
            </div>
          )}
        </Field>
      </div>
    );
  }

  return (
    <div>
      <Field name={name}>
        {({ field, form }) => (
          <div className="relative z-0 w-full  group">
            <label htmlFor={name} className="inputlabeldesing capitalize">
              {label}
              {isrequired && <span className="red_icon">*</span>}
            </label>
            {multiple ? (
              <Autocomplete
                multiple={multiple}
                id={name}
                options={options ?? []}
                disabled={disabled}
                getOptionLabel={(option) => `${option?.[optionlablename]}`}
                getOptionKey={(option) => option?.[optionlablevalue]}
                onChange={(e, val) => {
                  setSelectedVal(val); // Set selected values (array for multiple)
                  if (multiple) {
                    // Handle multiple selections
                    form.setFieldValue(
                      name,
                      val.map((option) => option[optionlablename]) // Store selected labels in form
                    );
                  } else {
                    form.setFieldValue(name, val?.[optionlablename]); // Single selection
                  }
                  // Set input value as comma-separated list for multiple selections
                  setInputValue(
                    multiple
                      ? val.map((option) => option[optionlablename]).join(", ")
                      : val?.[optionlablename]
                  );
                  if (onSelect) {
                    onSelect(val);
                  }
                }}
                freeSolo
                value={selectedVal} // Ensure this is an array for multiple selections
                renderInput={(params) => (
                  <div ref={params.InputProps.ref}>
                    <input
                      type="text"
                      {...params.inputProps}
                      name={name}
                      value={inputVal} // Display selected value(s)
                      onChange={(e) => {
                        handlechange(e);
                      }}
                      placeholder={placeholdervalue}
                      className="inputmaindesing"
                    />
                  </div>
                )}
                onInputChange={(event, newValue) => {
                  // Handle input change here if needed
                }}
              />
            ) : ismultipleSelect ? (
              <div>
                <Select
                  isMulti
                  name="colors"
                  options={options ?? []} // Fallback to empty array if options is undefined
                  className="basic-multi-select"
                  classNamePrefix="select"
                  styles={colourStylesgrey}
                  value={selectedVal} // Ensure this is an array for multi-select
                  getOptionLabel={(option) =>
                    option[optionlablename] ?? option["label"] ?? ""
                  }
                  getOptionValue={(option) =>
                    option[optionlablevalue] ?? option["value"] ?? ""
                  }
                  onChange={(value) => {
                    setSelectedVal(value); // Set selected value
                    form.setFieldValue(name, value); // Update form field value
                  }}
                  onInputChange={(e) => {
                    onChange && onChange(e); // Call onChange if provided
                  }}
                  menuPlacement="auto"
                />
              </div>
            ) : (
              <Autocomplete
                multiple={multiple}
                id={name}
                options={options || []}
                getOptionLabel={(option) => {
                  return `${option?.[optionlablename]}`;
                }}
                getOptionKey={(option) => option?.[optionlablevalue]}
                disabled={disabled}
                onChange={(e, val) => {
                  setSelectedVal(val);
                  form.setFieldValue(name, val?.[optionlablename]);
                  setInputValue(val?.[optionlablename]);
                  if (onSelect) {
                    onSelect(val);
                  }
                }}
                // freeSolo
                value={selectedVal}
                renderInput={(params) => (
                  <div ref={params.InputProps.ref}>
                    <input
                      type="text"
                      {...params.inputProps}
                      name={name}
                      value={inputVal}
                      onChange={(e) => {
                        isinputvalue &&
                          form.setFieldValue(name, e.target.value);
                        handlechange(e);
                      }}
                      placeholder={placeholdervalue}
                      className="inputmaindesing"
                    />
                  </div>
                )}
                onInputChange={(event, newValue) => {
                  // Handle input change here if needed
                }}
              />
            )}

            {/* <div
              onClick={() => {
                setSelectedVal(null); // Clear selected value
                setInputValue(""); // Clear input value
                form.setFieldValue(name, ""); // Reset form field value if needed
              }}
            >
              reset val
            </div> */}

            {showError ? (
              <ErrorMessage component={TextError} name={name} />
            ) : (
              <div className="error">{Err}</div>
            )}
          </div>
        )}
      </Field>
    </div>
  );
};

export default CustomInputAutocomplete;
