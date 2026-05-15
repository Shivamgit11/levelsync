import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

const SearchBar = ({
  placeholder = "search databases",
  searchValue,
  setSearchValue,
  className,
  type = "text",
}) => {
  const handleSearchContact = (e) => {
    setSearchValue(e.target.value);
  };

  return (
    <div className="flex">
    
      <div className="flex items-center relative mr-2 ml-2">
        {(type === "text" && <SearchIcon className="contactsearchbartext" />)}
        <input
          type={type}
          placeholder={placeholder}
          className={`contactsearchiconofrext width350pximp ${className}`}
          value={searchValue}
          onChange={handleSearchContact}
        />
        {searchValue?.length > 0 && type === "text" &&  (
          <div
            onClick={() => setSearchValue("")}
            className="absolute right-[13px]  cursor-pointer"
          >
            <ClearIcon fontSize="small" />
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
