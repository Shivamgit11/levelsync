import React, { Fragment } from "react";
import ReportsAccordion from "../Common/ReportsAccordion";
import SimpleHeading from "../Common/Controls/Headings/SimpleHeading";

const SelfReport = () => {
  return (
    <Fragment>
      <div className="">
        <SimpleHeading title={"Self Inventory"} />
        <ReportsAccordion />
      </div>
    </Fragment>
  );
};

export default SelfReport;
