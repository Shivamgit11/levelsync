import React, { useState } from "react";
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css"; // theme css file
import { COMMON_API_GET_FUNCTION } from "../../utils/Services/apifunction";
import moment from "moment";

const DateRangePickerComponent = ({ DownloadApi }) => {
  // State to store the date range
  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(),
    endDate: new Date(),
    key: "selection",
  });

  // Handler to update the state when dates are selected
  const handleSelect = (ranges) => {
    ExportExcelFile(ranges);
    setSelectionRange(ranges.selection);
  };

  const ExportExcelFile = async (rangeValue) => {
    try {
      const fileType = "excel";

      // Determine the appropriate URL path and file type
      const fileExtension = fileType === "excel" ? "xlsx" : "pdf";
      const responseType =
        fileType === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";

      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: `${DownloadApi}?sDate=${moment(
          new Date(rangeValue?.selection?.startDate)
        ).format("YYYY-MM-DD")}&eDate=${moment(
          new Date(rangeValue?.selection?.endDate)
        ).format("YYYY-MM-DD")}`,
        ISRETURNABLE: false,
        IsBlob: true,
        Type: "param",
        IsFullReturn: true,
        Data: {
          sDate: moment(new Date(rangeValue?.selection?.startDate)).format(
            "YYYY-MM-DD"
          ),
          eDate: moment(new Date(rangeValue?.selection?.endDate)).format(
            "YYYY-MM-DD"
          ),
        },
      });

      let fileName = `instituteinfo.${fileExtension}`; // Default file name

      const contentDisposition = response.headers?.get("Content-Disposition");

      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
        if (fileNameMatch && fileNameMatch[1]) {
          fileName = fileNameMatch[1];
        }
      }
      const blob = new Blob([response?.data], { type: responseType });
      const urlObject = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObject;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(urlObject);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="date-range-picker-container">
      <DateRangePicker
        ranges={[selectionRange]}
        rangeColors={["#3942B0", "#3942B0", "#3942B0"]}
        onChange={handleSelect}
        months={2} // Number of months to display
        direction="horizontal" // Display direction
      />
    </div>
  );
};

export default DateRangePickerComponent;
