import React, { Fragment, useEffect, useState } from "react";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction";
import Button from "../../components/Common/Buttons/Default";
import {
  COMPOSE_EMAIL,
  COMPOSE_SMS,
  COMPOSE_SMS_EMAIL_SCHEDULE_AT_TIME,
} from "../../utils/Services/apiroutes";
import { toast } from "react-toastify";
import universallogo from "../../Assets/Images/Auth/cengagefullnamelogoinsvg.svg";
import SpinnerLoader from "../Common/Spinner";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import TextField from "@mui/material/TextField";
import dayjs from "dayjs";

import moment from "moment";
import { he } from "date-fns/locale";
import { CENGAGE_SAMS_SVGS } from "../../Assets/Svgs/Commonsvg";
import { Link } from "react-router-dom";

const ActionSendEmail = ({
  ParentData,
  HandleSubmission,
  SelectedContacts,
  isCustom = false,
  CustomValue,
  forTemplateid = 2,
  FormDataValue,
}) => {
  const [emailTemplates, setEmailTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState([]);
  const [isloading, setisloading] = useState(false);
  const [submissionloading, setsubmissionloading] = useState(false);
  const [formdata, setformdata] = useState(FormDataValue);
  useEffect(() => {
    (async () => {
      try {
        setisloading(true);
        const result = await COMMON_API_GET_FUNCTION({
          UrlPath: `/templates?forTemplate=${forTemplateid}`,
          ISRETURNABLE: false,
        });
        setEmailTemplates(result?.object);
        setSelectedTemplate(result?.object?.[0]);
        setisloading(false);
      } catch (err) {
        setisloading(false);

        console.error(err);
      }
    })();
  }, []);


  const handleComposeEmail = async () => {
    try {
      setsubmissionloading(true);
      const newFormData = new FormData();
      if (forTemplateid === 2) {
        newFormData.append(
          "body",
          `${selectedTemplate?.templateHtml || ""}${footerHtml}`
        );
        newFormData.append("emailSubject", ParentData?.subject);
        newFormData.append("templateId", selectedTemplate?.id);
        SelectedContacts?.forEach((element) => {
          newFormData.append(
            "contactIds",
            `${element?.profEmail ?? element?.email ?? element?.emailID}`
          );
        });
        // newFormData.append("contactIds", `shivam@wearetechtonic.com`);
        if (isCustom && CustomValue?.length > 0) {
          CustomValue?.map((item) => {
            item && newFormData.append("contactIds", item);
          });
        }

        if (ParentData?.emailFile) {
          newFormData.append("file", ParentData?.emailFile);
        }
      } else if (forTemplateid === 1) {
        newFormData.append(
          "smsText",
          `${selectedTemplate?.templateHtml || ""}\n${formdata?.smstext}`
        );
        newFormData.append("templateId", selectedTemplate?.id);
        newFormData.append("subject", selectedTemplate?.templateName);
        SelectedContacts?.forEach((element) => {
          newFormData.append(
            "contactNumbers",
            `${element?.profMobile ?? element?.contNum ?? element?.phoneNumber}`
          );
        });
        if (isCustom && CustomValue?.length > 0) {
          CustomValue?.map((item) => {
            item && newFormData.append("contactNumbers", item);
          });
        }
        // newFormData.append("contactNumbers", `8409572083`);
        if (formdata?.phoneFile) {
          newFormData.append("file", formdata?.phoneFile);
        }
      }

      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: forTemplateid === 2 ? COMPOSE_EMAIL : COMPOSE_SMS,
        ContentType: "multipart/form-data",
        Type: "multipart/form-data",
        Data: { newFormData },
      });

      if (result?.res) {
        setsubmissionloading(false);
        toast.success(result?.res?.message ?? "Email Send SuccessFUlly");
        HandleSubmission();
      }
    } catch (err) {
      setsubmissionloading(false);
      console.error(err);
    }
  };

  const scheduleEmailHanlder = async () => {
    try {
      if (!ParentData?.subject || !formdata?.scheduledtime) {
        toast.error("Either Subject or Time is Missing");
        return;
      }
      const newFormData = new FormData();
      newFormData.append(
        "body",
        forTemplateid === 2
          ? `${selectedTemplate?.templateHtml || ""}${footerHtml}`
          : `${selectedTemplate?.templateHtml || ""}\n${formdata?.smstext}`
      );
      newFormData.append("schedEmailSubject", ParentData?.subject); //scheduleType
      newFormData.append("templateId", selectedTemplate?.id);
      if (forTemplateid === 1) {
        newFormData.append("subject", selectedTemplate?.templateName);
      }

      newFormData.append("scheduleType", 2);
      newFormData.append(
        "scheduleTime",
        moment(formdata?.scheduledtime).format("MM/DD/yyyy hh:mm a")
      );
      SelectedContacts?.length > 0
        ? SelectedContacts?.forEach((element) => {
            newFormData.append(
              "contactIds",
              forTemplateid === 2
                ? `${element?.profEmail ?? element?.email ?? element?.emailID}`
                : `${
                    element?.profMobile ??
                    element?.contNum ??
                    element?.phoneNumber
                  }`
            );
          })
        : newFormData.append("contactIds", []);
      if (CustomValue?.length > 0) {
        CustomValue?.map((item) => {
          item && newFormData.append("contactIds", item);
        });
      }
      if (ParentData?.emailFile) {
        newFormData.append("multipartFile", ParentData?.emailFile);
      }
      newFormData.append("forTemplateid", forTemplateid);
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: COMPOSE_SMS_EMAIL_SCHEDULE_AT_TIME,
        ContentType: "multipart/form-data",
        Type: "multipart/form-data",
        Data: { newFormData },
      });

      if (result?.res) {
        toast.success(result?.res?.message ?? "Email Send SuccessFUlly");
        HandleSubmission();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const footerHtml = `
  <style>
  /* General Table Styling */
  table {
    width: 100%;
    border-collapse: collapse;
  }
  
  /* Footer cell styling */
  .footer-cell {
    font-size: 11px;
    font-weight: bold;
    color: #777;
    background-color: white;
    padding: 10px;
    // border: 1px dotted #777;
  }

  /* Hyperlink styling */
  a {
    font-size: 11px;
    color: blue;
    text-decoration: underline;
    margin-right: 15px;
  }

  /* Image container */
  .footer-image-container {
    position: relative;
  }

  #m-footer-image {
    width: 170px;
    height: 52px;
  }

  /* Loading indicator styling */
  .loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(230, 230, 230, 0.7);
    width: 100%;
    height: 100%;
    text-align: center;
    display: none;
  }
  
  .loading-overlay img {
    margin-top: 20%;
  }
  
  /* Form styling for image upload */
  .image-upload-form {
    display: none;
    background: rgba(0, 0, 0, 0.5);
    padding: 4px;
    border-radius: 5px;
  }
  
  .image-upload-form input {
    font-size: 10px;
    color: black;
  }

  .image-upload-form .custom_but {
    font-size: 10px;
  }
</style>

<table style="width:100%">
  <tbody>
    <tr>
      <td class="footer-cell" style="border-top: 1px dotted grey; width: 80%">
        <div>
          <a href="https://staging-sams-v3.netlify.app/privacy-policy" target="_blank">Privacy Policy</a>
          <a href="https://staging-sams-v3.netlify.app/unsubscribe" target="_blank">Unsubscribe</a>
        </div>

        <div style="font-weight: bold; font-size: 11px; color: #777; background-color: white; ">Cengage Learning India Pvt. Ltd.</div>
        <div style="font-weight: bold; font-size: 11px; color: #777; background-color: white; ">7th Floor, Fusion Square, Plot No. 5A &amp; 5B, Sector-126</div>
        <div style="font-weight: bold; font-size: 11px; color: #777; background-color: white; ">Noida- 201303</div>
        <div style="font-weight: bold; font-size: 11px; color: #777; background-color: white; ">Tel: (91) 120 6841300</div>
        <div style="font-weight: bold; font-size: 11px; color: #777; background-color: white; ">Fax: (91) 120 6841311</div>
        <div style="font-weight: bold; font-size: 11px; color: #777; background-color: white; ">Email: <a href="mailto:asia.infoindia@cengage.com">asia.infoindia@cengage.com</a></div>
        <div style="font-weight: bold; font-size: 11px; color: #777; background-color: white; ">Web: <a href="http://www.cengage.co.in" target="_blank">www.cengage.co.in</a></div>
      </td>

      <td class="footer-cell" style="border-top: 1px dotted grey; vertical-align: middle;">
  <div class="footer-image-container" style="display: flex; justify-content: center; align-items: center; height: 100px;">
  <img src="https://d9h7lldhk83wo.cloudfront.net/logo1.png" id="m-footer-image" alt="Cengage Learning Logo" style="max-width: 100%; height: auto;" />
  </div>
  
</td>

    
    </tr>
  </tbody>
</table>


`;

  if (isloading) return <SpinnerLoader loading={isloading} />;
  if (emailTemplates?.length === 0)
    return (
      <div className="flex justify-center items-center text-center h-[50vh] max-h-[50vh] bg-[#CDDEFF] rounded-lg shadow-md">
        <div className="text-center">
          {/* SVG or Image */}
          <div className="mb-6 flex justify-center">
            {CENGAGE_SAMS_SVGS?.nodataFound}
          </div>

          {/* Message */}
          <p className="text-xl font-semibold text-gray-800 mb-4">
            No Templates found!
          </p>

          {/* Call to Action */}
          {forTemplateid === 2 && (
            <p className="text-md text-gray-700">
              <Link
                to="/action/templates"
                className="text-blue-600 hover:text-blue-800 font-medium transition duration-300"
                onClick={() => {
                  HandleSubmission();
                }}
              >
                Create Now
              </Link>
            </p>
          )}
        </div>
      </div>
    );
  return (
    <Fragment>
      <div className="block md:grid grid-cols-8 gap-2 mb-2 ">
        <div className="col-span-2 bg-[#CDDEFF] rounded-[8px] p-2 h-[50vh] max-h-[50vh] overflow-auto   gap-2   ">
          {emailTemplates?.map((item, index) => (
            <div
              key={index}
              className={` p-2 mb-2 rounded-[8px] hover:bg-[#A3A1A4] cursor-pointer hover:text-[#ffffff] ${
                item?.id === selectedTemplate?.id
                  ? "bg-[#A3A1A4] text-[#ffffff]"
                  : "bg-[#F5F5F5]"
              }`}
              onClick={() => {
                setSelectedTemplate(item);
              }}
            >
              {item?.templateName}
            </div>
          ))}
        </div>

        <div className="col-span-6 bg-[#3942B0] p-4 rounded-lg shadow-lg text-white">
          {/* Subject Heading */}
          {forTemplateid === 2 && (
            <h2 className="text-xl font-bold mb-3 text-[#CDDEFF]">
              Subject: {ParentData?.subject || "No Subject Provided"}
            </h2>
          )}
          {/* Email Content */}
          <div
            dangerouslySetInnerHTML={{
              __html:
                forTemplateid === 1
                  ? selectedTemplate?.templateHtml
                  : `${selectedTemplate?.templateHtml || ""}${footerHtml}`,
            }}
            className={`max-h-[40vh] overflow-auto shadow-2xl  ${
              forTemplateid === 1 &&
              "p-[10px] rounded-[4px] bg-[#A3A1A4] text-[#ffffff]"
            }`}
          />

          {forTemplateid === 1 && (
            <textarea
              className="c03gb c3ff8 w-100imp mt-2"
              rows="16"
              cols="40"
              value={formdata?.smstext}
              placeholder="Write your Message here..."
              onChange={(e) => {
                setformdata((_pre) => ({
                  ..._pre,
                  smstext: e.target.value,
                }));
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  setformdata((_pre) => ({
                    ..._pre,
                    smstext: _pre.smstext + "\n",
                  }));
                }
              }}
            />
          )}
        </div>
      </div>
      <div className="flex justify-end gap-2 items-center">
        <div className=" flex justify-between  gap-2 items-center bg-[#ffffff] py-2 px-1 rounded-[4px]">
          <div className="w-[80%]">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["DateTimePicker"]}>
                <DateTimePicker
                  onChange={(value) => {
                    setformdata((_pre) => ({
                      ..._pre,
                      scheduledtime: value?.$d,
                    }));
                  }}
                  minDateTime={dayjs()} // Ensures the user cannot select a date/time in the past
                  renderInput={(props) => (
                    <TextField
                      {...props}
                      variant="outlined"
                      sx={{
                        // Styling the root input container
                        "& .MuiOutlinedInput-root": {
                          height: "32px", // Set height of the input field
                          borderRadius: "8px", // Rounded borders
                          "& fieldset": {
                            borderColor: "#999", // Border color of the input field
                          },
                          "&:hover fieldset": {
                            borderColor: "#6200ea", // Border color on hover
                          },
                        },
                        // Styling the input element itself
                        "& .MuiInputBase-input": {
                          height: "32px", // Ensure the input text height is 32px
                          padding: "0 8px", // Adjust padding inside the input
                          fontSize: "14px", // Font size for the input
                        },
                        "& .MuiInputBase-input-MuiOutlinedInput-input": {
                          height: "32px",
                        },
                      }}
                    />
                  )}
                />
              </DemoContainer>
            </LocalizationProvider>
          </div>
          <div>
            <Button
              type="submit"
              text="Schedule "
              loading={submissionloading}
              disabled={submissionloading}
              click={scheduleEmailHanlder}
            />
          </div>
        </div>
        <div>
          <Button
            type="submit"
            text={`Compose ${forTemplateid === 2 ? "Email" : "Sms"}`}
            disabled={submissionloading}
            click={handleComposeEmail}
          />
        </div>
      </div>
    </Fragment>
  );
};

export default ActionSendEmail;
