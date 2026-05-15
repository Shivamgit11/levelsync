import React, { Fragment } from "react";
import FormElement from "./Formelement";

const FormComponent = ({
  type,
  HandleSubmit,
  formElements,
  state,
  setstate,
  Button1Name,
  Button1Type,
  Button2Name,
  Button3Type,
  component1,
  colspan = 2,
  NewComponent
}) => {
  return (
    <Fragment>
      <div className="flex gap-4">
        <div className="w-[100%]">
          <form onSubmit={HandleSubmit}>
            <div
              className={`${colspan === 2
                ? "grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-[1rem]"
                : "grid grid-cols-1 lg:grid-cols-2 gap-[1rem] mb-[1.25rem]"
                }`}
            >
              {formElements.map((item) => (
                <Fragment key={item.name}>
                  {item?.SubHeading ? (
                    <div className="subheading col-span-4">
                      {item?.SubHeadingName}
                    </div>
                  ) : item?.usenew ? (
                    // Render component1 conditionally
                    component1
                  ) : (
                    <FormElement
                      label={item?.label}
                      type={item?.type}
                      placeholdervalue={item?.placeholder}
                      Name={item.name}
                      value={(state && state[item?.name]) || ""}
                      onchange={(e) => {
                        setstate((prev) => ({
                          ...prev,
                          [e.target.name]: item?.type === "number"?Number(e.target.value):e.target.value,
                        }));
                      }}
                      optionvalue={item?.options || []}
                      selectvalue={item?.selectvalue ?? "name"}
                      labelKey={item?.labelKey}
                      valueKey={item?.valueKey}
                      getDataFunction={item?.getDataFunction}
                      accessDataKey={item?.accessDataKey}
                    />
                  )}
                </Fragment>
              ))}
            </div>
            {NewComponent && NewComponent()}

            <div className="flex justify-end mt-[1.25rem] gap-4">
              {Button1Name && (
                <button className="normalbuttondesing">{Button1Name}</button>
              )}
              {Button2Name && (
                <button className="normalbuttondesing">{Button2Name}</button>
              )}
            </div>
          </form>
        </div>
      </div>
    </Fragment>
  );
};


export default FormComponent;
