import React, { useState, useEffect, useRef } from "react";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

const WordWrapEllipse = ({ MaxWidth = "20ch", Text = "" }) => {
  const textRef = useRef(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const LightTooltip = styled(({ className, ...props }) => (
    <Tooltip {...props} classes={{ popper: className }} />
  ))(({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: "#CDDEFF",
      color: "#000000",
      boxShadow: theme.shadows[1],
      fontSize: 12,
    },
  }));
  useEffect(() => {
    const element = textRef.current;
    if (element) {
      // Check if the text overflows the max width
      setIsOverflowing(element.scrollWidth > element.clientWidth);
    }
  }, [Text, MaxWidth]);

  return (
    <div className="w-fit">
      {isOverflowing ? (
        <LightTooltip title={Text} placement="right">
          <div
            ref={textRef}
            className="work_ellipes cursor-pointer"
            style={{
              maxWidth: MaxWidth,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {Text}
          </div>
        </LightTooltip>
      ) : (
        <div
          ref={textRef}
          className="work_ellipes"
          style={{
            maxWidth: MaxWidth,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            cursor: "initial",
          }}
        >
          {Text}
        </div>
      )}
    </div>
  );
};

export default WordWrapEllipse;
