import {
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
} from "@mui/material";
import { DeleteForever } from "@mui/icons-material";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setIsOpen } from "../../../../utils/Store/Modal/ModalSlice";
// import Button from "../../components/Common/Buttons/Default";
import Button from "../../Buttons/Default";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import FormControl from "../../Controls/FormControl";
import { COMMON_API_PUT_FUNCTION } from "../../../../utils/Services/apifunction";
import { RESET_PASSWORD } from "../../../../utils/Services/apiroutes";
const ResetModal = ({ setReload, url, params }) => {
  const [selectedVal, setselectedVal] = useState({});
  const dispatch = useDispatch();
  const { Authdata } = useSelector((state) => state.auth);

  async function ResetModalHandler(values) {
    try {
      const result = await COMMON_API_PUT_FUNCTION({
        UrlPath: RESET_PASSWORD,
        TYPE: "body",
        DATA: {
          emailId: values?.formData?.emailid,
          oldPassword: values?.formData?.oldPassword,
          newPassword: values?.formData?.newPassword,
        },
      });

      // if (res.status === 200) {
      //   toast.success("Item deleted successfully");
      // }
      dispatch(setIsOpen(false));
      setReload();
    } catch (error) {
      toast.error(error);
    }
  }

  const validationSchema = Yup.object().shape({
    formData: Yup.object().shape({
      emailid: Yup.string().email("Invalid email address").required("Required"),
      oldPassword: Yup.string().min(
        6,
        "Password must be at least 6 characters"
      ),
      newPassword: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Required"),
    }),
  });


  return (
    <>
      {/* <DialogTitle id="alert-dialog-title">{"Reset Password"}</DialogTitle> */}
      <div>
        <div className="w-[400px]">
          {" "}
          <Formik
            initialValues={{
              formData: {
                emailid: Authdata?.sub,
                oldPassword: "",
                newPassword: "",
              },
            }}
            validationSchema={validationSchema}
            enableReinitialize
            onSubmit={ResetModalHandler}
          >
            {({ setFieldValue, values, errors }) => {
              return (
                <Form className="form_default">
                  {/* <Loader loading={loading} /> */}

                  <div className={`grid  gap-[1rem] mb-[1rem]`}>
                    <div>
                      <FormControl
                        control="InputLabel"
                        label={"Email"}
                        // placeholder="Institute Name"
                        name="formData.emailid"
                        // inputvaluedata={values.formData.instID}
                        disabled={true}
                        type={"text"}
                        isrequired={true}
                      />
                    </div>
                    <div>
                      <FormControl
                        control="InputLabel"
                        label={"Old Password"}
                        // placeholder="Institute Name"
                        name="formData.oldPassword"
                        // inputvaluedata={values.formData.instID}
                        type={"password"}
                        isrequired={true}
                      />
                    </div>
                    <div>
                      <FormControl
                        control="InputLabel"
                        label={"New Password"}
                        // placeholder="Institute Name"
                        name="formData.newPassword"
                        type={"password"}
                        // inputvaluedata={values.formData.instID}

                        isrequired={true}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end mt-[1.25rem] gap-4 mt-2">
                    <div>
                      <Button type="submit" text="Submit" />
                    </div>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>
      <DialogActions></DialogActions>
    </>
  );
};

export default ResetModal;
