import React, { useMemo } from "react";
import WordWrapEllipse from "../../Common/WordWrapEllipse";

export const PlannedVsActualGeneratedColumn = () => {
  return useMemo(
    () => [
      {
        Header: "Institute",
        MinWidth: "150px",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"200px"} Text={value?.instName} />
            </span>
          </div>
        ),
        accessor: "instName",
      },
      {
        Header: "Planned Dates",
        MinWidth: "200px",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"300px"} Text={value?.plannedDates} />
            </span>
          </div>
        ),
        accessor: "plannedDates",
      },
      {
        Header: "Call Creation Dates",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse
                MaxWidth={"300px"}
                Text={value?.actualCallDates}
              />
            </span>
          </div>
        ),
        accessor: "actualCallDates",
      },
      {
        Header: "No. of Calls Made",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"300px"} Text={value?.noOfCalls} />
            </span>
          </div>
        ),
        accessor: "noOfCalls",
      },
    ],
    []
  );
};

export const SubOrdinatesPlannedVsActualGeneratedColumn = () => {
  return useMemo(
    () => [
      {
        Header: "Sales Rep",
        MinWidth: "150px",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"200px"} Text={value?.srName} />
            </span>
          </div>
        ),
        accessor: "srName",
      },
      {
        Header: "Institute",
        MinWidth: "200px",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"300px"} Text={value?.instName} />
            </span>
          </div>
        ),
        accessor: "instName",
      },
      {
        Header: "Planned Dates",
        MinWidth: "200px",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"300px"} Text={value?.plannedDates} />
            </span>
          </div>
        ),
        accessor: "plannedDates",
      },
      {
        Header: "Call Creation Dates",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse
                MaxWidth={"300px"}
                Text={value?.actualCallDates}
              />
            </span>
          </div>
        ),
        accessor: "actualCallDates",
      },
      {
        Header: "No. of Calls Made",
        Cell: ({ value }) => (
          <div className="cursor-pointer">
            <span className="fullnamedata RemoveTablePadding cursor-pointer">
              <WordWrapEllipse MaxWidth={"300px"} Text={value?.noOfCalls} />
            </span>
          </div>
        ),
        accessor: "noOfCalls",
      },
    ],
    []
  );
};
