import React, { useMemo, useState } from "react";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  BROWSE_USER_INVENTORY,
  DOWNLOAD_USER_INVENTORY,
} from "../../utils/Services/apiroutes";
import WordWrapEllipse from "../Common/WordWrapEllipse";
import TableLayout from "../Common/TableLayout";
import CustomPagination from "../Common/CustomPagination";
import Button from "../../components/Common/Buttons/Default";
import { COMMON_API_GET_FUNCTION } from "../../utils/Services/apifunction";
import SearchBar from "../Common/SearchBar";

const BrowseUserInventory = () => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading] =
    useSearch(
      BROWSE_USER_INVENTORY,
      {
        pageNo: 0,
        rowSize: 12,
        searchText: "",
        criteria: "title",
      },
      "get"
    );
  const [selectedContacts, setselectedContacts] = useState([]);
  const BrowseUserInventoryColumn = useMemo(() => {
    const columns = [
      {
        Header: "Sales Rep ",
        accessor: (value) => (
          <div className="cursor-pointer flex gap-2">
            <input
              type="checkbox"
              onChange={(e) => {
                const isChecked = e.target.checked;
                setselectedContacts(
                  (prev) =>
                    isChecked
                      ? [...prev, value.userId] // Add userId if checked
                      : prev.filter((item) => item !== value.userId) // Remove userId if unchecked
                );
              }}
              checked={selectedContacts.includes(value.userId)}
            />

            <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.fullName}`}</span>
          </div>
        ),
      },
      {
        Header: "Email",
        accessor: (value) => (
          <span className="emailLowerCase">
            <WordWrapEllipse MaxWidth={"200px"} Text={value?.email ?? ""} />{" "}
          </span>
        ),
      },
      {
        Header: "Phone No.",
        accessor: (value) => (
          <span>
            <WordWrapEllipse MaxWidth={"200px"} Text={value?.phone} />
          </span>
        ),
      },
      {
        Header: "User Category",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <p>{` ${value.userCategory}`}</p>
          </div>
        ),
      },
      {
        Header: "Region",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <p>{value?.region}</p>
          </div>
        ),
      },

      {
        Header: "Other Inventory",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <p>{` ${value.otherInventory}`}</p>
          </div>
        ),
      },
      {
        Header: "Self Inventory",
        MinWidth: "150px",
        accessor: (value) => (
          <div>
            <p>{` ${value.selfInventory}`}</p>
          </div>
        ),
      },
      {
        Header: " ",
        MinWidth: "150px",
        accessor: (value) => {
          return (
            <div className="flex gap-2">
              <div>
                <Button
                  type="button"
                  text="Self"
                  click={() =>
                    handleDownload({ UserId: value?.userId, SelfOther: 1 })
                  }
                />
              </div>
              <div>
                <Button
                  type="Other"
                  text="Other"
                  click={() =>
                    handleDownload({ UserId: value?.userId, SelfOther: 2 })
                  }
                />
              </div>
              <div>
                <Button
                  type="Other"
                  text="Both"
                  click={() =>
                    handleDownload({ UserId: value?.userId, SelfOther: 0 })
                  }
                />
              </div>
            </div>
          );
        },
      },
    ];

    return columns;
  }, [selectedContacts]);

  const handleDownload = async ({ UserId, SelfOther, isCommon = false }) => {
    try {
      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: DOWNLOAD_USER_INVENTORY,
        ISRETURNABLE: false,
        IsBlob: true,
        IsFullReturn: true,
        Type: "param",
        Data: {
          userId: isCommon ? selectedContacts?.toString() : UserId,
          selfOrOther: SelfOther,
        },
      });
      let fileName = "userinventory.xlsx"; // Default file name

      const contentDisposition = response.headers?.get("Content-Disposition");

      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
        if (fileNameMatch && fileNameMatch[1]) {
          fileName = fileNameMatch[1];
        }
      }
      const blob = new Blob([response?.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      // Create a download link
      const urlObject = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = urlObject;
      link.download = fileName;

      // Append the link to the document and trigger the download
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(urlObject);

      return { res: "File downloaded successfully" };
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-h-[70vh] min-h-[50vh] overflow-auto">
      <div className="mt-2 flex justify-between">
        <SearchBar
          placeholder="Search User Inventory..."
          searchValue={params?.searchText}
          className={"bg-[#F5F5F5]"}
          setSearchValue={(value) => {
            setParams((pre) => {
              return {
                ...pre,
                searchText: value?.trim(),
                // criteria: criteriavalue,
              };
            });
            // setSearchValue(value);
          }}
        />
        <div className="flex gap-2">
          <div>
            <Button
              type="button"
              text="Self"
              click={() =>
                handleDownload({
                  UserId: selectedContacts,
                  SelfOther: 1,
                  isCommon: true,
                })
              }
            />
          </div>
          <div>
            <Button
              type="Other"
              text="Other"
              click={() =>
                handleDownload({
                  UserId: selectedContacts,
                  SelfOther: 2,
                  isCommon: true,
                })
              }
            />
          </div>
          <div>
            <Button
              type="Other"
              text="Both"
              click={() =>
                handleDownload({
                  UserId: selectedContacts,
                  SelfOther: 0,
                  isCommon: true,
                })
              }
            />
          </div>
        </div>
      </div>
      <div className="mt-[1%] overflow-auto">
        <TableLayout
          columns={BrowseUserInventoryColumn}
          data={data ?? []}
          loading={loading}
        />
      </div>

      {metaData?.totalAmountOfPages > 1 && (
        <CustomPagination
          count={metaData?.totalAmountOfPages}
          setCurrentPage={(page) => {
            setParams((pre) => {
              return { ...pre, pageNo: page };
            });
          }}
        />
      )}
    </div>
  );
};

export default BrowseUserInventory;
