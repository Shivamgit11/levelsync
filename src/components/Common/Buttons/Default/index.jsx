import React from "react";
import SpinnerLoader from "../../Spinner";

function Default({ type, text, disabled, click, ClassName, loading = false }) {
  return (
    <button
      className={`default_btn  ${ClassName}`}
      type={type}
      disabled={disabled}
      onClick={() => {
        click && click();
      }}
    >
      {loading && (
        <div>
          <SpinnerLoader loading={loading} IsFormButton={true} />
        </div>
      )}{" "}
      {text}
    </button>
  );
}

export default Default;
