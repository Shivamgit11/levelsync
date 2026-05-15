import React from "react";
import Select from "react-select";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

const SearchableDropdown = ({
  selectedOption,
  setSelectedOption,
  placeholdervalue = "Search Book Type",
  optionvalue,
  onchange,
  Name,
  selectvalue = "name",
  showSearchIcon = true,
  FieldWidth = "350px",
}) => {
  const handleInputChange = (inputValue) => {
    setSelectedOption(inputValue);
  };

  const customStyles = {
    control: (provided) => ({
      ...provided,
      minWidth: "350px",
      padding: "0.25rem",
      display: "flex",
      alignItems: "center",
    }),
    input: (provided) => ({
      ...provided,
      paddingLeft: "2rem", // Ensures space for the search icon
    }),
  };

  return (
    <div className="flex items-center relative">
      {showSearchIcon && <SearchIcon className="contactsearchbartext z-10" />}
      <div className="relative z-0 w-full  group">
        <select
          id="countries"
          name={Name}
          onChange={onchange}
          className={`block py-2.5 px-4 w-full text-sm text-gray-500 bg-[white]  selectdesingcomponent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer  selectsearchcomponent  `}
          style={{
            paddingLeft: showSearchIcon ? "42px" : undefined,
            width: FieldWidth,
          }}
        >
          <option value="" disabled  hidden className="text-[#5a5a5a]">
            {placeholdervalue}
          </option>

          {optionvalue?.map((item, index) => {
            return (
              <option
                value={item?.value}
                key={index}
                className="peer-focus:font-medium absolute text-sm text-gray-900 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                {item[selectvalue]}{" "}
              </option>
            );
          })}
        </select>
      </div>
      {selectedOption && (
        <div
          onClick={() => setSelectedOption(null)}
          className="absolute right-[10px] cursor-pointer"
        >
          <ClearIcon fontSize="small" />
        </div>
      )}
    </div>
  );
};

export default SearchableDropdown;
