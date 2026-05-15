import React, { useEffect, useRef, useState } from "react";
import EmailEditor, { EditorRef, EmailEditorProps } from "react-email-editor";
import FormikControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import {
  COMMON_API_DELETE_FUNCTION,
  COMMON_API_POST_FUNCTION,
} from "../../utils/Services/apifunction";
import { ADD_HTML_MAILER_TEMPLATE } from "../../utils/Services/apiroutes";
import { toast } from "react-toastify";

const CreateTemplate = () => {
  const [formdata, setformdata] = useState({
    titlename: "",
  });
  const [loading, setloading] = useState(false);
  const editorRef = useRef(null);

  // editorRef?.current?.editor?.registerCallback(
  //   "image",
  //   async function (file, done) {
  //     var data = new FormData();
  //     debugger;
  //     data.append("file", file.attachments[0]);
  //     const result = await COMMON_API_POST_FUNCTION({
  //       UrlPath: `s3/upload-image`,
  //       Type: "multipart/form-data",
  //       Data: data,
  //     });
  //     if (result?.res) {
  //       done({ progress: 100, url: result?.res?._response?.data?.[0] });
  //     }
  //   }
  // );

  const handleSumbitTemplate = async (e) => {
    e.preventDefault();
    try {
      setloading(true);
      let datasaving;
      let datasavinghtml;
      if (editorRef.current) {
        try {
          // Save the design
          await new Promise((resolve) => {
            editorRef?.current?.editor?.saveDesign((design) => {
              // setSavedData(design);
              datasaving = design;
              resolve();
            });
          });

          // Export HTML
          const unlayer = editorRef.current?.editor;
          if (unlayer) {
            await new Promise((resolve) => {
              unlayer.exportHtml((data) => {
                const { design, html } = data;
                // setExportHtml(html);
                datasavinghtml = html;
                // setisloading(false);
                resolve();
              });
            });

            // Display success message
            // toast.success("Design saved successfully");
          }
        } catch (error) {
          // Handle errors if any
          console.error("Error saving design:", error);
        }
      }

      const data = {
        templateName: formdata?.titlename,
        forTemplate: 2,
        templateCode: JSON.stringify(datasaving),
        templateHtml: datasavinghtml ?? "",
      };
      const result = await COMMON_API_POST_FUNCTION({
        UrlPath: ADD_HTML_MAILER_TEMPLATE,
        Type: "body",
        Data: {
          ...data,
        },
      });
      if (result?.message) {
        setloading(false);

        toast.success(result?.message);
      }
    } catch (err) {
      setloading(false);

      console.error(err);
    }
  };

  const handleEditorLoad = () => {
    if (editorRef?.current?.editor) {
      editorRef.current.editor.registerCallback("image", async (file, done) => {
        const newFormData = new FormData();
        newFormData.append("file", file.attachments[0]);
        const result = await COMMON_API_POST_FUNCTION({
          UrlPath: `s3/upload-image`,
          ContentType: "multipart/form-data",
          Type: "multipart/form-data",
          Data: { newFormData },
        });

        if (result?.res) {
          done({ progress: 100, url: result?.res?.object });
        }
      });
    }
  };

  useEffect(() => {
    setTimeout(() => {
      if (editorRef.current?.editor) {
        editorRef.current.editor.loadDesign(
          JSON.parse(
            "{\"counters\":{\"u_column\":8,\"u_row\":4,\"u_content_image\":2,\"u_content_text\":4,\"u_content_button\":3,\"u_content_html\":2,\"u_content_social\":2},\"body\":{\"id\":\"tuL6EdsOGJ\",\"rows\":[{\"id\":\"VJT75Eej7E\",\"cells\":[1],\"columns\":[{\"id\":\"dmyqHeMIR3\",\"contents\":[{\"id\":\"p4u3XipwHT\",\"type\":\"image\",\"values\":{\"containerPadding\":\"0px\",\"anchor\":\"\",\"src\":{\"url\":\"https://d9h7lldhk83wo.cloudfront.net/templates/2024-12-23/1734935607883-Screenshot%20from%202024-12-23%2011-16-59.png\",\"width\":1585,\"height\":94},\"textAlign\":\"center\",\"altText\":\"\",\"action\":{\"name\":\"web\",\"values\":{\"href\":\"\",\"target\":\"_blank\"}},\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"_meta\":{\"htmlID\":\"u_content_image_1\",\"htmlClassNames\":\"u_content_image\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true,\"pending\":false}}],\"values\":{\"backgroundColor\":\"\",\"padding\":\"0px\",\"border\":{},\"borderRadius\":\"0px\",\"_meta\":{\"htmlID\":\"u_column_1\",\"htmlClassNames\":\"u_column\"}}}],\"values\":{\"displayCondition\":null,\"columns\":false,\"_styleGuide\":null,\"backgroundColor\":\"\",\"columnsBackgroundColor\":\"\",\"backgroundImage\":{\"url\":\"\",\"fullWidth\":true,\"repeat\":\"no-repeat\",\"size\":\"custom\",\"position\":\"center\",\"customPosition\":[\"50%\",\"50%\"]},\"padding\":\"0px\",\"anchor\":\"\",\"hideDesktop\":false,\"_meta\":{\"htmlID\":\"u_row_1\",\"htmlClassNames\":\"u_row\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true}},{\"id\":\"YFEa3A4aSx\",\"cells\":[36.13,63.87],\"columns\":[{\"id\":\"oeTgXtldSv\",\"contents\":[{\"id\":\"UUHGULQmIC\",\"type\":\"image\",\"values\":{\"containerPadding\":\"0px\",\"anchor\":\"\",\"src\":{\"url\":\"https://d9h7lldhk83wo.cloudfront.net/templates/2024-12-23/1734935639053-Screenshot%20from%202024-12-23%2011-18-42.png\",\"width\":382,\"height\":507},\"textAlign\":\"center\",\"altText\":\"\",\"action\":{\"name\":\"web\",\"values\":{\"href\":\"\",\"target\":\"_blank\"}},\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"_meta\":{\"htmlID\":\"u_content_image_2\",\"htmlClassNames\":\"u_content_image\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true,\"pending\":false}},{\"id\":\"7mjWCPRmuP\",\"type\":\"text\",\"values\":{\"containerPadding\":\"5px\",\"anchor\":\"\",\"fontSize\":\"14px\",\"textAlign\":\"left\",\"lineHeight\":\"140%\",\"linkStyle\":{\"inherit\":true,\"linkColor\":\"#0000ee\",\"linkHoverColor\":\"#0000ee\",\"linkUnderline\":true,\"linkHoverUnderline\":true},\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"_meta\":{\"htmlID\":\"u_content_text_1\",\"htmlClassNames\":\"u_content_text\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true,\"text\":\"<p style=\\\"line-height: 140%;\\\"><strong>ISBN: 9789360537913</strong><br /><strong>Paperback | © 2024</strong><br /><strong>India Release Year: 2024</strong><br /><strong>Price: INR 550</strong></p>\",\"_languages\":{}}}],\"values\":{\"backgroundColor\":\"\",\"padding\":\"0px\",\"border\":{},\"borderRadius\":\"0px\",\"_meta\":{\"htmlID\":\"u_column_2\",\"htmlClassNames\":\"u_column\"}}},{\"id\":\"3dZJw_pPuM\",\"contents\":[{\"id\":\"XVdtCjb4yk\",\"type\":\"button\",\"values\":{\"href\":{\"name\":\"web\",\"values\":{\"href\":\"\",\"target\":\"_blank\"}},\"buttonColors\":{\"color\":\"#fee449\",\"backgroundColor\":\"#292f7c\",\"hoverColor\":\"#FFFFFF\",\"hoverBackgroundColor\":\"#3AAEE0\"},\"size\":{\"autoWidth\":true,\"width\":\"100%\"},\"fontSize\":\"14px\",\"lineHeight\":\"120%\",\"textAlign\":\"left\",\"padding\":\"10px 20px\",\"border\":{},\"borderRadius\":\"4px\",\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"containerPadding\":\"5px\",\"anchor\":\"\",\"_meta\":{\"htmlID\":\"u_content_button_1\",\"htmlClassNames\":\"u_content_button\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true,\"text\":\"Overview\",\"_languages\":{},\"calculatedWidth\":98,\"calculatedHeight\":37}},{\"id\":\"wrvShO08tB\",\"type\":\"text\",\"values\":{\"containerPadding\":\"5px\",\"anchor\":\"\",\"fontSize\":\"10px\",\"textAlign\":\"left\",\"lineHeight\":\"140%\",\"linkStyle\":{\"inherit\":true,\"linkColor\":\"#0000ee\",\"linkHoverColor\":\"#0000ee\",\"linkUnderline\":true,\"linkHoverUnderline\":true},\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"_meta\":{\"htmlID\":\"u_content_text_2\",\"htmlClassNames\":\"u_content_text\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true,\"text\":\"<p style=\\\"line-height: 140%;\\\">This textbook includes the fundamentals and the latest on environmental<br />science and environmental issues. The last decades have witnessed<br />alarming signs of environmental destruction and associated consequences<br />in the form of pollution, climate change, global warming, species<br />extinction, and collapsing ecosystems. The disharmony in the environment<br />is the result of reckless development, mindless consumption, and failure to<br />acknowledge the interdependencies. To address environmental issues, there<br />is a need for holistic and interdisciplinary perspectives to appreciate socio-<br />cultural differences, understand economic and political realities and<br />integrate all these to know more about our ways and means of interacting<br />with nature.</p>\",\"_languages\":{}}}],\"values\":{\"backgroundColor\":\"\",\"padding\":\"0px\",\"border\":{},\"borderRadius\":\"0px\",\"_meta\":{\"htmlID\":\"u_column_3\",\"htmlClassNames\":\"u_column\"}}}],\"values\":{\"displayCondition\":null,\"columns\":false,\"_styleGuide\":null,\"backgroundColor\":\"\",\"columnsBackgroundColor\":\"\",\"backgroundImage\":{\"url\":\"\",\"fullWidth\":true,\"repeat\":\"no-repeat\",\"size\":\"custom\",\"position\":\"center\"},\"padding\":\"0px\",\"anchor\":\"\",\"hideDesktop\":false,\"_meta\":{\"htmlID\":\"u_row_2\",\"htmlClassNames\":\"u_row\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true}},{\"id\":\"hNbs8UVoQa\",\"cells\":[1,1],\"columns\":[{\"id\":\"zPlqcPCSzQ\",\"contents\":[{\"id\":\"VA83HGbqCe\",\"type\":\"button\",\"values\":{\"href\":{\"name\":\"web\",\"values\":{\"href\":\"\",\"target\":\"_blank\"}},\"buttonColors\":{\"color\":\"#fee449\",\"backgroundColor\":\"#292f7c\",\"hoverColor\":\"#FFFFFF\",\"hoverBackgroundColor\":\"#3AAEE0\"},\"size\":{\"autoWidth\":true,\"width\":\"100%\"},\"fontSize\":\"14px\",\"lineHeight\":\"120%\",\"textAlign\":\"left\",\"padding\":\"10px 20px\",\"border\":{},\"borderRadius\":\"4px\",\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"containerPadding\":\"5px\",\"anchor\":\"\",\"_meta\":{\"htmlID\":\"u_content_button_2\",\"htmlClassNames\":\"u_content_button\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true,\"text\":\"Table of Contents\",\"_languages\":{},\"calculatedWidth\":149,\"calculatedHeight\":37}},{\"id\":\"mMDdSzB9Mp\",\"type\":\"html\",\"values\":{\"html\":\"<ol style=\\\"margin-left: -20px;\\\">\\n            <li>Introduction to Environment and Environmental Studies</li>\\n   <li>Natural Resources and Their Co\\nnservation</li>\\n            <li>Ecosystems and Ecology</li>\\n            <li>Biodiversity</li>\\n            <li>Environmental Pollution</li>\\n            <li>Waste Management</li>\\n            <li>Disasters and Disaster Management</li>\\n            <li>Social Issues and the Environment</li>\\n            <li>Human Population and the Environment</li>\\n            <l\",\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"containerPadding\":\"5px 5px 5px 0px\",\"anchor\":\"\",\"_meta\":{\"htmlID\":\"u_content_html_1\",\"htmlClassNames\":\"u_content_html\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true}}],\"values\":{\"backgroundColor\":\"\",\"padding\":\"0px\",\"border\":{},\"borderRadius\":\"0px\",\"_meta\":{\"htmlID\":\"u_column_4\",\"htmlClassNames\":\"u_column\"}}},{\"id\":\"sfyu_vCRoU\",\"contents\":[{\"id\":\"LUd4IQ-E5l\",\"type\":\"button\",\"values\":{\"href\":{\"name\":\"web\",\"values\":{\"href\":\"\",\"target\":\"_blank\"}},\"buttonColors\":{\"color\":\"#fee449\",\"backgroundColor\":\"#292f7c\",\"hoverColor\":\"#FFFFFF\",\"hoverBackgroundColor\":\"#3AAEE0\"},\"size\":{\"autoWidth\":true,\"width\":\"100%\"},\"fontSize\":\"14px\",\"lineHeight\":\"120%\",\"textAlign\":\"left\",\"padding\":\"10px 20px\",\"border\":{},\"borderRadius\":\"4px\",\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"containerPadding\":\"5px\",\"anchor\":\"\",\"_meta\":{\"htmlID\":\"u_content_button_3\",\"htmlClassNames\":\"u_content_button\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true,\"text\":\"Key Features\",\"_languages\":{},\"calculatedWidth\":123,\"calculatedHeight\":37}},{\"id\":\"nYrLwxR0ce\",\"type\":\"html\",\"values\":{\"html\":\" <ul style=\\\"margin-left: -20px;\\\">\\n            <li>Latest updated text on environmental studies</li>\\n            <li>Newly added/updated cases related to recent environmental issues</li>\\n            <li>Tables and illustrations to supplement and augment the text</li>\\n            <li>Rich pedagogical features for enhanced learning</li>\\n            <li>Fieldwork exercises for a holistic view on environmental protection</li>\\n        </ul>\",\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"containerPadding\":\"5px 5px 5px 0px\",\"anchor\":\"\",\"_meta\":{\"htmlID\":\"u_content_html_2\",\"htmlClassNames\":\"u_content_html\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true}}],\"values\":{\"backgroundColor\":\"\",\"padding\":\"0px\",\"border\":{},\"borderRadius\":\"0px\",\"_meta\":{\"htmlID\":\"u_column_5\",\"htmlClassNames\":\"u_column\"}}}],\"values\":{\"displayCondition\":null,\"columns\":false,\"_styleGuide\":null,\"backgroundColor\":\"\",\"columnsBackgroundColor\":\"\",\"backgroundImage\":{\"url\":\"\",\"fullWidth\":true,\"repeat\":\"no-repeat\",\"size\":\"custom\",\"position\":\"center\"},\"padding\":\"0px\",\"anchor\":\"\",\"hideDesktop\":false,\"_meta\":{\"htmlID\":\"u_row_3\",\"htmlClassNames\":\"u_row\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true}},{\"id\":\"dAxjuabyxO\",\"cells\":[37.33,29.34,33.33],\"columns\":[{\"id\":\"DRY62ULYEF\",\"contents\":[{\"id\":\"P8KsImD_t4\",\"type\":\"text\",\"values\":{\"containerPadding\":\"10px\",\"anchor\":\"\",\"fontSize\":\"14px\",\"color\":\"#ffffff\",\"textAlign\":\"left\",\"lineHeight\":\"140%\",\"linkStyle\":{\"inherit\":false,\"linkColor\":\"#0000ee\",\"linkHoverColor\":\"#0000ee\",\"linkUnderline\":true,\"linkHoverUnderline\":true,\"body\":false},\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"_meta\":{\"htmlID\":\"u_content_text_3\",\"htmlClassNames\":\"u_content_text\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true,\"text\":\"<p style=\\\"line-height: 140%;\\\"><a rel=\\\"noopener\\\" href=\\\"https://www.cengage.co.in/\\\" target=\\\"_blank\\\" data-u-link-value=\\\"eyJuYW1lIjoid2ViIiwiYXR0cnMiOnsiaHJlZiI6Int7aHJlZn19IiwidGFyZ2V0Ijoie3t0YXJnZXR9fSJ9LCJ2YWx1ZXMiOnsiaHJlZiI6Imh0dHBzOi8vd3d3LmNlbmdhZ2UuY28uaW4vIiwidGFyZ2V0IjoiX2JsYW5rIn19\\\">https://www.cengage.co.in/</a></p>\",\"_languages\":{}}}],\"values\":{\"backgroundColor\":\"\",\"padding\":\"0px\",\"border\":{},\"borderRadius\":\"0px\",\"_meta\":{\"htmlID\":\"u_column_6\",\"htmlClassNames\":\"u_column\"}}},{\"id\":\"UkMomIz5u6\",\"contents\":[{\"id\":\"Zaz5pbAYuV\",\"type\":\"text\",\"values\":{\"containerPadding\":\"10px\",\"anchor\":\"\",\"fontSize\":\"14px\",\"color\":\"#ffffff\",\"textAlign\":\"center\",\"lineHeight\":\"140%\",\"linkStyle\":{\"inherit\":true,\"linkColor\":\"#0000ee\",\"linkHoverColor\":\"#0000ee\",\"linkUnderline\":true,\"linkHoverUnderline\":true},\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"_meta\":{\"htmlID\":\"u_content_text_4\",\"htmlClassNames\":\"u_content_text\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true,\"text\":\"<p style=\\\"line-height: 140%;\\\">Order Now</p>\",\"_languages\":{}}}],\"values\":{\"backgroundColor\":\"\",\"padding\":\"0px\",\"border\":{},\"borderRadius\":\"0px\",\"_meta\":{\"htmlID\":\"u_column_7\",\"htmlClassNames\":\"u_column\"}}},{\"id\":\"pHHJjHcQi-\",\"contents\":[{\"id\":\"tStLnypJju\",\"type\":\"social\",\"values\":{\"containerPadding\":\"10px\",\"anchor\":\"\",\"icons\":{\"iconType\":\"circle\",\"icons\":[{\"name\":\"LinkedIn\",\"url\":\"https://www.linkedin.com/company/cengage-learning\"}],\"editor\":{\"data\":{\"showDefaultIcons\":true,\"showDefaultOptions\":true,\"customIcons\":[],\"customOptions\":[]}}},\"align\":\"center\",\"iconSize\":20,\"spacing\":5,\"hideDesktop\":false,\"displayCondition\":null,\"_styleGuide\":null,\"_meta\":{\"htmlID\":\"u_content_social_2\",\"htmlClassNames\":\"u_content_social\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true}}],\"values\":{\"backgroundColor\":\"\",\"padding\":\"0px\",\"border\":{},\"borderRadius\":\"0px\",\"_meta\":{\"htmlID\":\"u_column_8\",\"htmlClassNames\":\"u_column\"}}}],\"values\":{\"displayCondition\":null,\"columns\":false,\"_styleGuide\":null,\"backgroundColor\":\"\",\"columnsBackgroundColor\":\"#292f7c\",\"backgroundImage\":{\"url\":\"\",\"fullWidth\":true,\"repeat\":\"no-repeat\",\"size\":\"custom\",\"position\":\"center\"},\"padding\":\"0px\",\"anchor\":\"\",\"hideDesktop\":false,\"_meta\":{\"htmlID\":\"u_row_4\",\"htmlClassNames\":\"u_row\"},\"selectable\":true,\"draggable\":true,\"duplicatable\":true,\"deletable\":true,\"hideable\":true}}],\"headers\":[],\"footers\":[],\"values\":{\"_styleGuide\":null,\"popupPosition\":\"center\",\"popupWidth\":\"600px\",\"popupHeight\":\"auto\",\"borderRadius\":\"10px\",\"contentAlign\":\"center\",\"contentVerticalAlign\":\"center\",\"contentWidth\":500,\"fontFamily\":{\"label\":\"Arial\",\"value\":\"arial,helvetica,sans-serif\"},\"textColor\":\"#000000\",\"popupBackgroundColor\":\"#FFFFFF\",\"popupBackgroundImage\":{\"url\":\"\",\"fullWidth\":true,\"repeat\":\"no-repeat\",\"size\":\"cover\",\"position\":\"center\"},\"popupOverlay_backgroundColor\":\"rgba(0, 0, 0, 0.1)\",\"popupCloseButton_position\":\"top-right\",\"popupCloseButton_backgroundColor\":\"#DDDDDD\",\"popupCloseButton_iconColor\":\"#000000\",\"popupCloseButton_borderRadius\":\"0px\",\"popupCloseButton_margin\":\"0px\",\"popupCloseButton_action\":{\"name\":\"close_popup\",\"attrs\":{\"onClick\":\"document.querySelector('.u-popup-container').style.display = 'none';\"}},\"language\":{},\"backgroundColor\":\"#F7F8F9\",\"preheaderText\":\"\",\"linkStyle\":{\"body\":true,\"linkColor\":\"#0000ee\",\"linkHoverColor\":\"#0000ee\",\"linkUnderline\":true,\"linkHoverUnderline\":true},\"backgroundImage\":{\"url\":\"\",\"fullWidth\":true,\"repeat\":\"no-repeat\",\"size\":\"custom\",\"position\":\"center\"},\"_meta\":{\"htmlID\":\"u_body\",\"htmlClassNames\":\"u_body\"}}},\"schemaVersion\":17}"
          )
        );
      } else {
        console.error("Editor is not initialized yet.");
      }
    }, 5000);
  }, []);

  return (
    <div>
      <FormikControl
        control="SimpleHeading"
        title="Create Html Mailer Template"
      />
      <form className="form_default pb-2" onSubmit={handleSumbitTemplate}>
        <div className="grid grid-cols-4 mb-2">
          <div className="block">
            <label className="capitalize">
              Template Name
              {/* {isrequired && <span className="red_icon">*</span>} */}
            </label>

            <input
              name={"emailtemplate"}
              value={formdata?.titlename}
              type={"text"}
              onChange={(e) => {
                setformdata((prev) => ({
                  ...prev,
                  titlename: e.target.value,
                }));
              }}
              placeholder={"Enter Email Template Name"}
            />
          </div>
        </div>
        <EmailEditor
          ref={editorRef}
          onLoad={handleEditorLoad}
          options={{
            features: { ai: false },
          }}
          editorId="templateEditor"
          minHeight={"60ch"}
          defaultWidth={600}
        />
        <div className="flex justify-end my-2">
          <div>
            <Button
              type="submit"
              text="Save"
              loading={loading}
              disabled={loading}
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateTemplate;
