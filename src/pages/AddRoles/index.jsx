import { Formik, Form } from "formik";
import Loader from "../../components/Common/Loader";
import FormControl from "../../components/Common/Controls/FormControl";
import Button from "../../components/Common/Buttons/Default";
import { useEffect, useState } from "react";
import useSearch from "../../utils/CustomHooks/useSearch";
import {
  ADDROLE,
  GETALLPERMISSIONS,
  GETSEARCH,
  GET_ROLE_TYPE,
  USERROLE,
} from "../../utils/Services/apiroutes";
import {
  COMMON_API_POST_FUNCTION,
  POSTDATA,
} from "../../utils/Services/apifunction";
import { toast } from "react-toastify";

const AddRole = () => {
  const [assigendRolles, setAssignedRoles] = useState([]);
  const [selectedRoleType, setSelectedRoleType] = useState();
  const [...role] = useSearch(USERROLE, null, 'get');
  const [...permission] = useSearch(GETALLPERMISSIONS, null, 'get');
  const [selectedMultipleValue, setselectedMultipleValue] = useState({});
  const [options, setOptions] = useState({});
  const permissions = permission[0];
  const roles = role[0];
  function handle(values, { resetForm }) {
    POSTDATA(ADDROLE, {
      ...values.formData,
      permList: assigendRolles,
      ...(selectedRoleType?.roleId && {
        roleId: selectedRoleType?.roleId,
      }),
    })
      .then((res) => {
        toast.success(res.message ?? res?.res?.message);
        resetForm();
        setAssignedRoles([]);
      })
      .catch((err) => {
        toast.error(err.message);
      });
  }

  function chackBoxHandler(e) {
    const value = e.target.value;
    const checked = e.target.checked;
    if (!checked) {
      const filterPermissons = assigendRolles.filter(
        (item) => Number(item) !== Number(value)
      );
      setAssignedRoles(filterPermissons);
    } else {
      setAssignedRoles([...assigendRolles, Number(value)]);
    }
  }
  const handleChangeAutoCity = async (data, name) => {
    if (name?.length >= 3) {
      setselectedMultipleValue((prev) => ({
        [data]: name,
      }));
    }
  };

  useEffect(() => {
    const delaysearcfun = setTimeout(async () => {
      const firstKey = Object.keys(selectedMultipleValue)[0];
      const firstValue = selectedMultipleValue[firstKey];
      if (firstValue) {
        const endpoints = {
          roleType: GETSEARCH,
        };

        try {
          const new_data = {
            getThese: "role",
            q: firstValue,
          };
          const result = await COMMON_API_POST_FUNCTION({
            UrlPath: endpoints[firstKey],
            Type: "body",
            Data: new_data,
          });
          setOptions((prevOptions) => ({
            ...prevOptions,
            [firstKey]: result?.res?.object ?? [],
          }));
        } catch (error) {
          console.error(error);
        }
      }
    }, 1000);
    return () => clearTimeout(delaysearcfun);
  }, [selectedMultipleValue]);
  return (
    <>
      <>
        <div className="">
          <Formik
            initialValues={{
              formData: {
                roleType: "",
                srRoleID: "",
                permList: [],
              },
            }}
            onSubmit={handle}
            enableReinitialize
          >
            {({ setFieldValue, values, resetForm }) => {
              return (
                <Form className="form_default">
                  <Loader loading={!permissions[0]} />
                  <div>
                    <FormControl control="SimpleHeading" title={"Add Role"} />
                  </div>

                  <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]`}
                  >
                    {/* <div>
                      <FormControl
                        control="InputLabel"
                        label={"Role Type"}
                        name="formData.roleType"
                        type={"text"}
                        placeholder="Role Type"
                      />
                    </div> */}
                    <div>
                      {" "}
                      <FormControl
                        control="CustomInputAutocomplete"
                        label={"Role Type"}
                        name={`formData.roleType`}
                        optionlablename={"roleType"}
                        isinputvalue={true}
                        // selectedValue={options?.Department?.filter((item) =>
                        //   formdata?.deptList?.includes(item?.id)
                        // )}
                        // inputvaluedata={values?.formData?.city}
                        optionlablevalue={"roleId"}
                        options={options?.roleType ?? []}
                        selectedValue={selectedRoleType}
                        onSelect={(value) => {
                          setSelectedRoleType(value);
                          setFieldValue(`formData.srRoleID`, value?.srRoleID);
                          setAssignedRoles(value?.permList);
                        }}
                        onChange={(data) =>
                          handleChangeAutoCity(`roleType`, data)
                        }
                        isrequired={true}
                      />
                    </div>

                    <div>
                      <FormControl
                        control="SelectLabel"
                        label={"Supervisor Role"}
                        name="formData.srRoleID"
                        options={roles?.map((item) => ({
                          id: item.roleID,
                          label: item.roleType,
                          ...item,
                        }))}
                      />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-sm md:text-sm text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
                      Assign Role
                    </h1>
                  </div>
                  <div
                    className={`grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-[1rem]`}
                  >
                    {permissions.map((item, index) => {
                      return (
                        <div className="row" key={index}>
                          <div className="flex items-center">
                            <input
                              className="mx-2"
                              value={item.permID}
                              checked={assigendRolles.includes(item.permID)}
                              type="checkbox"
                              onChange={chackBoxHandler}
                            />
                            <label
                              for="accented-light"
                              style={{ marginBottom: "0px" }}
                            >
                              {item?.permName}
                            </label>
                          </div>
                          {/* <ErrorMessage component={TextError} name={name} /> */}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-end mt-[1.25rem] gap-4">
                    <div>
                      <Button
                        type={"submit"}
                        text={selectedRoleType?.roleId ? "Update" : "submit"}
                      />
                    </div>
                    <div>
                      <Button
                        type="button"
                        text="Clear"
                        click={() => {
                          resetForm();
                          setAssignedRoles([]);
                        }}
                      />
                    </div>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </>
    </>
  );
};

export default AddRole;
