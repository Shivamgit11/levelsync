import React, { useState } from "react";

const ReportsAccordion = ({ children }) => {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <div className="cursor-pointer text-center">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={`${
            open && "ring-4 ring-[#3942B0]/50 outline-none"
          } text-white bg-[#3942B0] hover:bg-[#3942B0]/90  font-medium rounded-lg text-sm px-5 py-1 text-center inline-flex items-center dark:focus:ring-[#3942B0]/50 me-2 mb-2`}
        >
          Show/Hide Search Fields
        </button>
      </div>
      {open && <div>{children}</div>}
    </div>
  );
};

export default ReportsAccordion;
