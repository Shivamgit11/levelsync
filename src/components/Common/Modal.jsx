import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";

const Popup = ({
  open = true,
  handleClose,
  body,
  modalSize = "xs",
}) => {
  return (
    <div>
      {" "}
      <Dialog
        fullWidth={true}
        maxWidth={modalSize}
        open={open}
        onClose={handleClose}
      >
        {body && body()}
      </Dialog>
    </div>
  );
};

export default Popup;
