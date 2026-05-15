import React, { useState, useEffect } from "react";
import FormControl from "../Common/Controls/FormControl";
import NewCall from "./NewCall";

const NewFollowUpCall = () => {
  const initialTab = 0;
  const [loading, setloading] = useState(false);
  // State to manage the active tab
  const [activeTab, setActiveTab] = useState(initialTab);

  // Update local storage when the active tab changes
  useEffect(() => {
    localStorage.setItem("activeTabservice", parseInt(activeTab));
  }, [activeTab]);

  return (
    <>
      <div className="">
        <div className="mb-[1.25rem]">
          <FormControl control="SimpleHeading" title={"Calls"} />
        </div>
        <div>
          <NewCall />
          {/* <CustomTabs
            activeTab={activeTab}
            onChange={setActiveTab}
            setActiveTab={setActiveTab}
          >
            <CustomTabPanel tabLabel="New Calls" key="1">
              <NewCall />
            </CustomTabPanel>
            <CustomTabPanel tabLabel="Follow Up Call" key="2">
              <NewCall />
            </CustomTabPanel>
          </CustomTabs> */}
        </div>
      </div>
    </>
  );
};

export default NewFollowUpCall;
