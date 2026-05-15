import React from "react";

function SpinnerLoader({ loading, IsFormButton = false }) {
  return (
    <div>
      {loading && (
        <div className="loadingSpinnerOverlay2">
          <div
            className="loadingSpinnerContainer"
            style={{
              width: IsFormButton && "20px",
              height: IsFormButton && "20px",
            }}
          >
            <div
              className="loadingSpinner"
              style={{
                width: IsFormButton && "20px",
                height: IsFormButton && "20px",
              }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SpinnerLoader;
