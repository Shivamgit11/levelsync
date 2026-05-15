import React from 'react';
import SearchInput from "../../../../Assets/Images/Form/search.svg"
import SearchIcon from '@mui/icons-material/Search';


function SearchBar(props) {
    const { placeholder, searchVal, setSearchVal } = props;

    const handleSearch = (event) => {
        const query = event.target.value;
        setSearchVal({search:query }); // Update search query state
    };

    return (
        <div className="search">
            <div className="">
                <button id="button-addon2" type="submit" className="search_btn">
                 <SearchIcon />

                </button>
            </div>
            <input
                type="search"
                value={searchVal} // Make sure to use the searchVal state as the input value
                onChange={handleSearch}
                placeholder={placeholder}
                aria-describedby="button-addon2"
                className="border-0"
            />
        </div>
    );
}

export default SearchBar;