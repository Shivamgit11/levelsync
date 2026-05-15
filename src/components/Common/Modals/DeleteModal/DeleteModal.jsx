import {
  Button,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
} from "@mui/material";
import { DeleteForever } from "@mui/icons-material";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setIsOpen } from "../../../../utils/Store/Modal/ModalSlice";

import { DELETEDATA } from "../../../../utils/Services/apifunction";
const DeleteModal = ({ setReload, url, params }) => {
  const dispatch = useDispatch();

  async function delteItemHandler() {
    try {
      const res = await DELETEDATA(url, params);
      if (res.status) {
        toast.success("Item deleted successfully");
      }
      dispatch(setIsOpen(false));
      setReload();
    } catch (error) {
      toast.error(error);
    }
  }
  return (
    <>
      <DialogTitle id="alert-dialog-title">
        {"Are you sure, you want to delete"}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          You can not revert you action
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            dispatch(setIsOpen(false));
          }}
          style={{ color: "gray" }}
        >
          Cancel
        </Button>
        <Button
          onClick={delteItemHandler}
          variant="outlined"
          color="error"
          startIcon={<DeleteForever />}
        >
          Delete
        </Button>
      </DialogActions>
    </>
  );
};

export default DeleteModal;
