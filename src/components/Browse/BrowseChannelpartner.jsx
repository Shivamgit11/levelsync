import React, { useMemo, useState } from "react";
import { BrowseUnivetsityOptionSearchSelect } from "./HelpersBrowse";
import FormElement from "../Common/Formelement";
import TableLayout from "../Common/TableLayout";

const BrowseChannelpartner = () => {
  const [formdetails, setformdetails] = useState();
  const BrowseChannelPartnerlColumn = useMemo(
    () => [
      {
        Header: "Organisation",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.organisation}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Cont. Person",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.contactperson}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Level1",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.level1}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "Level2",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.level2}`}</span>
                </div>
              }
            </>
          );
        },
      },
      {
        Header: "PHONE NUMBER",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.phonenumber}`}</span>
                </div>
              }
            </>
          );
        },
      },

      {
        Header: "Email",
        accessor: (value) => {
          return (
            <>
              {
                <div className="cursor-pointer">
                  <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.email}`}</span>
                </div>
              }
            </>
          );
        },
      },
    ],
    []
  );
  const dummyChannelPartnerData = useMemo(
    () => [
      {
        organisation: "ABC Company",
        contactperson: "John Doe",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "123-456-7890",
        email: "john.doe@example.com",
      },
      {
        organisation: "XYZ Corporation",
        contactperson: "Jane Smith",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "987-654-3210",
        email: "jane.smith@example.com",
      },
      {
        organisation: "Tech Innovators",
        contactperson: "Bob Johnson",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "555-123-4567",
        email: "bob.johnson@example.com",
      },
      {
        organisation: "Global Solutions",
        contactperson: "Alice Williams",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "777-888-9999",
        email: "alice.williams@example.com",
      },
      {
        organisation: "Data Experts Ltd",
        contactperson: "Michael Brown",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "333-555-7777",
        email: "michael.brown@example.com",
      },
      {
        organisation: "Innovate Technologies",
        contactperson: "Emily Davis",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "444-666-8888",
        email: "emily.davis@example.com",
      },
      {
        organisation: "Unified Systems",
        contactperson: "Chris Miller",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "666-999-1111",
        email: "chris.miller@example.com",
      },
      {
        organisation: "Future Solutions Inc",
        contactperson: "Samantha Wilson",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "888-111-3333",
        email: "samantha.wilson@example.com",
      },
      {
        organisation: "Smart Innovations",
        contactperson: "Daniel Taylor",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "222-444-6666",
        email: "daniel.taylor@example.com",
      },
      {
        organisation: "Dynamic Solutions",
        contactperson: "Olivia Jackson",
        level1: "Level 1",
        level2: "Level 2",
        phonenumber: "999-333-5555",
        email: "olivia.jackson@example.com",
      },
    ],
    []
  );

  return (
    <div className="">
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Browse Channel Partner 
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3  gap-[1rem] mb-[1.25rem]">
        {BrowseUnivetsityOptionSearchSelect?.map((item) => {
          return (
            <FormElement
              key={item.name}
              label={item?.label}
              type={item?.type}
              placeholdervalue={item?.placeholder}
              Name={item.name}
              value={(formdetails && formdetails[item?.name]) || ""}
              onchange={(e) => {
                setformdetails((prev) => ({
                  ...prev,
                  [e.target.name]: e.target.value,
                }));
              }}
              optionvalue={item?.options || []}
            />
          );
        })}

        <div className="col-span-2 md:col-span-2">
          <label className="inputlabeldesing invisible">&bbsl;</label>
          <div className=" flex justify-end gap-2 ">
            <button className="normalbuttondesing h-[38px]">Search</button>
          </div>
        </div>
      </div>

      <div className="mt-[1%] overflow-auto">
        <TableLayout columns={BrowseChannelPartnerlColumn} data={[]} />
      </div>
    </div>
  );
};

export default BrowseChannelpartner;
