import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  COMMON_API_GET_FUNCTION,
  getBrowseDepartmentDateApi,
} from "../../Services/apifunction";
import { BROWSE_NEW_FOLLOW_UP_CALL } from "../../Services/apiroutes";

export const getBrowseDepartmentdata = createAsyncThunk(
  "browse/getBrowseDepartmentdata",
  async (data) => {
    try {
      const result = await getBrowseDepartmentDateApi(data);

      return result?.res?.object && result?.res?.object;
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getBrowseNewFollowUPCallData = createAsyncThunk(
  "browse/getBrowseNewFollowUPCallData",
  async ({ size = 15, PageNumber = 0 }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: BROWSE_NEW_FOLLOW_UP_CALL,
        Type: "param",
        Data: {
          rowSize: size,
          pageNo: PageNumber,
        },
        ISRETURNABLE: false,
      });

      return result && result;
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const BrowseSlice = createSlice({
  name: "browse",
  initialState: {
    loading: false,
    DepartMentData: [],
    newFollowUPCallData: [],
  },
  reducers: {
    handleIsloading: (state, action) => {
      state.StateData = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getBrowseDepartmentdata.fulfilled, (state, { payload }) => {
      state.DepartMentData = payload;
    });
    builder.addCase(
      getBrowseNewFollowUPCallData.fulfilled,
      (state, { payload }) => {
        state.newFollowUPCallData = payload;
      }
    );
  },
});

export const { handleIsloading } = BrowseSlice.actions;

export default BrowseSlice?.reducer;
