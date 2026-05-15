import React, { useMemo } from "react";
import SimpleHeading from "../Common/Controls/Headings/SimpleHeading";
import useSearch from "../../utils/CustomHooks/useSearch";
import TableLayout from "../Common/TableLayout";

const BrowseTemplate = () => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch("/templates", { forTemplate: 2 }, "get");
  const BrowseTemplateUserColumn = useMemo(() => {
    const columns = [
      {
        Header: "Template Name",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.templateName}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Template",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer max-h-[20vh] overflow-auto">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">
                    {" "}
                    <div
                      dangerouslySetInnerHTML={{
                        __html: value?.templateHtml,
                      }}
                    />
                  </span>
                </div>
              }
            </>
          );
        },
      },
    ];

    return columns;
  });
  return (
    <div>
      <SimpleHeading title="Browse Template" />
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowseTemplateUserColumn}
          data={data ?? []}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default BrowseTemplate;
