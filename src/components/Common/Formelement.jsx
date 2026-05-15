import React, { Fragment, useState } from "react";
import CustomInputAutocomplete from "./Other/CustomInputAutocomplete";

const FormElement = (props) => {
  const {
    type,
    value,
    onchange,
    label,
    placeholdervalue,
    Name,
    optionvalue = [],
    selectvalue = "name",
    labelKey,
    valueKey,
    getDataFunction,
    accessDataKey,
  } = props;

  return (
    <Fragment>
      {type === "input" && (
        <div className="block">
          <label className="inputlabeldesing">{label}</label>
          <input
            className="inputmaindesing"
            name={Name}
            value={value ?? ""}
            onChange={onchange}
            placeholder={placeholdervalue}
          />
        </div>
      )}
      {type === "number" && (
        <div className="block">
          <label className="inputlabeldesing">{label}</label>
          <input
            className="inputmaindesing"
            name={Name}
            value={value ?? ""}
            onChange={onchange}
            placeholder={placeholdervalue}
            type="number"
          />
        </div>
      )}
      {type === "phone" && (
        <div className="block">
          <label className="inputlabeldesing">{label}</label>
          <input
            className="inputmaindesing"
            name={Name}
            value={value ?? ""}
            onChange={onchange}
            placeholder={placeholdervalue}
            type="tel"
          />
        </div>
      )}
      {type === "upload" && (
        <div className="block">
          <label className="inputlabeldesing">{label}</label>
          <input
            className="inputmaindesing"
            type="file"
            name={Name}
            value={value ?? ""}
            onChange={onchange}
            placeholder={placeholdervalue}
          />
        </div>
      )}
      {type === "date" && (
        <div className="block">
          <label className="inputlabeldesing">{label}</label>
          <input
            className="inputmaindesing"
            type="date"
            name={Name}
            value={value ?? ""}
            onChange={onchange}
            placeholder={placeholdervalue}
          />
        </div>
      )}

      {type === "select" && (
        <div className="relative z-0 w-full mb-5 group">
          <label className="inputlabeldesing">{label}</label>
          <select
            id="countries"
            name={Name}
            onChange={onchange}
            className={`block py-2.5 px-4 w-full text-sm text-gray-500 bg-[white]  selectdesingcomponent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer `}
          >
            <option
              value=""
              disabled
              selected
              hidden
              className="text-[#5a5a5a]"
            >
              {placeholdervalue}
            </option>

            {optionvalue?.map((item, index) => {
              return (
                <option
                  selected={item?.select}
                  key={index}
                  className="peer-focus:font-medium absolute text-sm text-gray-900 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                >
                  {item[selectvalue]}{" "}
                </option>
              );
            })}
          </select>
        </div>
      )}
      {type === "autocomplete" && (
        <div className="block">
          <CustomInputAutocomplete {...props} />
        </div>
      )}
    </Fragment>
  );
};
export default FormElement;
