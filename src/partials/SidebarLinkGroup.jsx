import React, { useState } from "react";

function SidebarLinkGroup({ children, activecondition, extraclass }) {
  const [open, setOpen] = useState(activecondition);

  const handleClick = () => {
    setOpen(!open);
  };

  return (
    <li
      className={`px-3 py-2 rounded-sm mb-0.5 last:mb-0 ${extraclass} ${
        activecondition && "bg-theme-darkblue"
      }`}
    >
      {children(handleClick, open)}
    </li>
  );
}

export default SidebarLinkGroup;
