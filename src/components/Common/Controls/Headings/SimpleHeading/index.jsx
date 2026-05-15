import React from "react";

function SimpleHeading({ title }) {
  return (
    <div className="">
      <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem] capitalize">
        {title}
      </h1>
    </div>
  );
}

export default SimpleHeading;
