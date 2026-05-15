import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Fade from "@material-ui/core/Fade";
import classNames from "classnames";
import { useDispatch, useSelector } from "react-redux";
import { setIsOpen } from "../../../../utils/Store/Modal/ModalSlice";

const useStyles = makeStyles((theme) => ({
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  paper: {
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[5],
  },
  palette: {
    background: {
      default: "#e4f0e2",
    },
  },
}));

const sizes = {
  xl: "width-75",
  lg: "width-50",
  md: "width-40",
  cs: "width-45",
  sm: "width-25",
};

const CommonModal = () => {
  const isModalOpen = useSelector((state) => state.modal.isModalOpen);
  const modalData = useSelector((state) => state.modal.modalData);
  const modalBody = useSelector((state) => state.modal.modalBody);
  const dispatch = useDispatch();


  const classes = useStyles();

  function closeModal() {
    dispatch(setIsOpen(false));
  }

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={isModalOpen}
        onClose={closeModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
          style: { backgroundColor: "rgba(0, 0, 0, 0.2)" },
        }}
      >
        <Fade in={isModalOpen}>
          <div
            id="custom-modal"
            className={classNames({
              [classes.paper]: true,
              [sizes[modalData?.size]]: true,
            })}
          >
            {modalBody}
          </div>
        </Fade>
      </Modal>
    </div>
  );
};

export default CommonModal;
