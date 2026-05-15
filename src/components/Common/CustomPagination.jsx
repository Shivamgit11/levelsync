import * as React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

const CustomPagination = ({ count, setCurrentPage, currentPage }) => {
  function changePageHandler(e, page) {
    if (page) {
      setCurrentPage(page - 1);
    }
  }
  return (
    <div
      className=" bottom-4 w-full flex items-center justify-center p-[2rem]"
      style={{
        paddingTop: "8px",
      }}
    >
      <Stack spacing={2}>
        <Pagination
          count={count}
          selected={currentPage}
          onChange={changePageHandler}
        />{" "}
      </Stack>
    </div>
  );
};

export default CustomPagination;
