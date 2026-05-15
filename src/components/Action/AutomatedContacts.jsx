import React, { Fragment, useState } from "react";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_PUT_FUNCTION,
} from "../../utils/Services/apifunction";
import {
  DOWNLOAD_CONTACT_CONTACT_EXCEL,
  DOWNLOAD_CONTACT_INSTITUTUE_DATA,
  DOWNLOAD_CONTACT_SALUTATION_TYPE,
  DOWNLOAD_INSTITUTE_DATA,
  UPLOAD_AUTOMATED_CONTACT,
} from "../../utils/Services/apiroutes";
import { toast } from "react-toastify";

const AutomatedContacts = () => {
  const [formdata, setformdata] = useState({});
  const downloadBasedCondition = async ({ Api }) => {
    try {
      const response = await COMMON_API_GET_FUNCTION({
        UrlPath: Api,
        ISRETURNABLE: false,
        IsBlob: true,
        IsFullReturn: true,
      });

      let fileName = `automated.xlsx`; // Default file name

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

  const uploadContactData = async () => {
    try {
      const newFormData = new FormData();
      newFormData.append("file", formdata?.phoneFile);
      const result = await COMMON_API_PUT_FUNCTION({
        UrlPath: UPLOAD_AUTOMATED_CONTACT,
        ContentType: "multipart/form-data",
        TYPE: "multipart/form-data",
        DATA: { newFormData },
      });

      if (result?.res) {
        toast.success(result?.res?.message ?? "Processed SuccessFully");
      }
    } catch (err) {
      toast.error(err.message ?? "something went wrong");
      console.error(err);
    }
  };
  return (
    <Fragment>
      {" "}
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          Automated Contacts
        </h1>
      </div>
      <div className="flex justify-between">
        <div>
          {" "}
          <button
            className="normalbuttondesing h-[38px]"
            onClick={() => {
              downloadBasedCondition({ Api: DOWNLOAD_CONTACT_INSTITUTUE_DATA });
            }}
          >
            Download Institute Data
          </button>{" "}
        </div>
        <div>
          {" "}
          <button
            className="normalbuttondesing h-[38px]"
            onClick={() => {
              downloadBasedCondition({ Api: DOWNLOAD_CONTACT_SALUTATION_TYPE });
            }}
          >
            Download Salutation Type
          </button>{" "}
        </div>
        <div>
          {" "}
          <button
            className="normalbuttondesing h-[38px]"
            onClick={() => {
              downloadBasedCondition({ Api: DOWNLOAD_CONTACT_CONTACT_EXCEL });
            }}
          >
            Download Contact Excel
          </button>{" "}
        </div>
        <div className="flex gap-2">
          <input
            type="file"
            accept=".xlsx, .xls, .csv"
            className="text-sm file:mr-4 file:py-2 bg-white file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-white file:cursor-pointer"
            onChange={(e) => {
              setformdata((_pre) => ({
                ..._pre,
                phoneFile: e.target.files[0],
              }));
            }}
          />
          <button
            className="normalbuttondesing h-[38px]"
            onClick={uploadContactData}
          >
            Upload
          </button>{" "}
        </div>
      </div>
    </Fragment>
  );
};

export default AutomatedContacts;
