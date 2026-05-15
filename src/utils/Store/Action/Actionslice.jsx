import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { COMMON_API_GET_FUNCTION } from "../../Services/apifunction";
import { GET_REQUEST_BOOK } from "../../Services/apiroutes";

export const getRequestedBookData = createAsyncThunk(
  "browse/getBrowseDepartmentdata",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: GET_REQUEST_BOOK,
        Type: "param",
        Data: {
          search: data ?? "",
          rowCount: 6,
        },
        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const ActionSlice = createSlice({
  name: "action",
  initialState: {
    loading: false,
    StateData: [],
    RequestBookData: [],
    requestbookloading: true,
  },
  reducers: {
    handleStateData: (state, action) => {
      state.StateData = action?.payload;
    },
    handleBrowseBooksData: (state, action) => {
      state.RequestBookData = action.payload;
    },
    handleBrowsBookLoading: (state, action) => {
      state.requestbookloading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getRequestedBookData.pending, (state) => {
        state.requestbookloading = true; // Set loading state to true
      })
      .addCase(getRequestedBookData.fulfilled, (state, { payload }) => {
        state.RequestBookData = payload;
        state.requestbookloading = false; // Set loading state to false when fulfilled
      })
      .addCase(getRequestedBookData.rejected, (state) => {
        state.requestbookloading = false; // Set loading state to false when rejected
      });
  },
});

export const { handleStateData } = ActionSlice?.reducer;

export default ActionSlice?.reducer;
