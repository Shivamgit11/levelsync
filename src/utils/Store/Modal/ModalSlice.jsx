import { createSlice } from "@reduxjs/toolkit";

export const ModalSlice = createSlice({
  name: "modal",
  initialState: {
    isModalOpen: false,
    modalData: { size: "sm" },
    modalBody: () => {},
  },
  reducers: {
    setIsOpen: (state, action) => {
      if (action.payload === false) {
        state.modalData = { size: "sm" };
      }
      state.isModalOpen = action.payload;
    },
    setModalData: (state, action) => {
      state.modalData = action.payload;
    },
    setModalBody: (state, action) => {
      state.modalBody = action.payload;
    },
  },
});

export const { setIsOpen, setModalData, setModalBody } = ModalSlice.actions;

export default ModalSlice.reducer;
