import React, { Fragment } from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import SimpleHeading from "../../Controls/Headings/SimpleHeading";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch } from "react-redux";
import { setIsOpen } from "../../../../utils/Store/Modal/ModalSlice";
const PredefinedModal = ({
  OPENPOPUP = false,
  HANDLECLSOEPOPUP,
  TITLE,
  CONTENT,
  BUTTON1,
  BUTTON2,
  HANDLEBUTTON1,
  HANDLEBUTTON2,
  MAXWIDTH = 400,
  MAXHEIGHT = "70vh",
  BUTTONCLASSNAME = "",
  BOTTOMCONTENT,
  Header,
  HandleClosePopup,
}) => {
  const dispatch = useDispatch();
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: MAXWIDTH,
    maxHeight: MAXHEIGHT,
    bgcolor: "background.paper",
    transform: "translate(-50%, -50%)",
    boxShadow: 1,
  };
  return (
    <Fragment>
      <Modal
        open={OPENPOPUP}
        onClose={HANDLECLSOEPOPUP}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        className="backgrounShadowBody"
      >
        <Box sx={style} className="ForFixWidthMobile p-[2rem] overflow-auto">
          <div className="flex justify-between">
            {" "}
            {Header && <SimpleHeading title={Header} />}{" "}
            <div
              className=""
              onClick={() => {
                dispatch(setIsOpen(false));
                HandleClosePopup && HandleClosePopup();
              }}
            >
              <CloseIcon />
            </div>
          </div>

          {React.isValidElement(CONTENT) ? CONTENT : <div>No Content Available</div>}
        </Box>
      </Modal>
    </Fragment>
  );
};

export default PredefinedModal;
