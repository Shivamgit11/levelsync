import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { COMMON_API_GET_FUNCTION } from "../../Services/apifunction";
import {
  COUNTRY_REP_WISE_SALES_REP_DATA,
  COUNTRY_REP_WISE_TERRITORY_DATA,
  DIRECT_SALES_REP,
  GET_ALL_INSTITUTE_STATE,
  GET_INSTITUTE_AND_UNIV_AS_CITY_AND_TYPE,
  GET_JUNIORS,
  GET_REPORTS_INSTITUTES_TYPE_AS_PER_CITIES,
  GET_REPORT_CITIES_AS_PER_STATE,
  GET_REQUEST_BOOK,
  STATEBYREGION,
} from "../../Services/apiroutes";

export const getReportsStateData = createAsyncThunk(
  "reports/getReportsStateData",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: GET_ALL_INSTITUTE_STATE,
        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getReportsCitiesAccordingToState = createAsyncThunk(
  "reports/getReportsCitiesAccordingToState",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: GET_REPORT_CITIES_AS_PER_STATE,
        Type: "param",
        Data: {
          stateId: data,
        },
        ISRETURNABLE: false,
      });

      let new_data = result?.object?.map((item, index) => ({
        cityId: index,
        cityName: item,
      }));

      return new_data;
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getInstituteTypeAccordingToCity = createAsyncThunk(
  "reports/getInstituteTypeAccordingToCity",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: GET_REPORTS_INSTITUTES_TYPE_AS_PER_CITIES,
        Type: "param",
        Data: {
          city: data,
        },
        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getUnivAndInstAccordignToTypeandCIty = createAsyncThunk(
  "reports/getUnivAndInstAccordignToTypeandCIty",
  async ({ City, InstType }, { dispatch, getState }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: GET_INSTITUTE_AND_UNIV_AS_CITY_AND_TYPE,
        Type: "param",
        Data: {
          city: City,
          instTypeId: InstType,
        },
        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getSalesRepTerritory = createAsyncThunk(
  "reports/getSalesRepTerritory",
  async (data, { dispatch, getState }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: COUNTRY_REP_WISE_TERRITORY_DATA,
        Type: "param",

        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getSalesRepAccordingtoTerritory = createAsyncThunk(
  "reports/getSalesRepAccordingtoTerritory",
  async (data, { dispatch, getState }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: COUNTRY_REP_WISE_SALES_REP_DATA,
        Type: "param",
        Data: {
          regionId: data,
        },
        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getCountryRepTerritoryData = createAsyncThunk(
  "reports/getCountryRepTerritoryData",
  async (data, { dispatch, getState }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: COUNTRY_REP_WISE_SALES_REP_DATA,
        Type: "param",
        Data: {
          regionId: data,
        },
        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getStatesAccordingToRegion = createAsyncThunk(
  "reports/getStatesAccordingToRegion",
  async (data, { dispatch, getState }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: STATEBYREGION,
        Type: "param",
        Data: {
          regionId: data,
        },
        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getSalesRep = createAsyncThunk(
  "reports/getSalesRep",
  async (data, { dispatch, getState }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DIRECT_SALES_REP,
        Type: "param",
        Data: {
          rowSize: 5000,
        },
        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getJuniors = createAsyncThunk(
  "reports/getJuniors",
  async (data, { dispatch, getState }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: GET_JUNIORS,
        Type: "param",
        Data: {
          rowSize: 5000,
        },
        ISRETURNABLE: false,
      });

      return result?.object && result?.object;
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const ReportsSlice = createSlice({
  name: "reports",
  initialState: {
    loading: false,
    StateData: [],
    StateAccordingToRegion: [],
    CityInStateData: [],
    instituteInCityData: [],
    univAndInstInCityData: [],
    SalesRepdata: [],
    SalesRepTerritoryData: [],
    SalesRep: [],
    JuniorsData: []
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
      .addCase(getReportsStateData.fulfilled, (state, { payload }) => {
        state.StateData = payload;
      })
      .addCase(
        getReportsCitiesAccordingToState.fulfilled,
        (state, { payload }) => {
          state.CityInStateData = payload;
        }
      )
      .addCase(
        getInstituteTypeAccordingToCity.fulfilled,
        (state, { payload }) => {
          state.instituteInCityData = payload;
        }
      )
      .addCase(
        getUnivAndInstAccordignToTypeandCIty.fulfilled,
        (state, { payload }) => {
          state.univAndInstInCityData = payload;
        }
      )
      .addCase(
        getSalesRepAccordingtoTerritory.fulfilled,
        (state, { payload }) => {
          state.SalesRepdata = payload;
          
        }
      )
      .addCase(getSalesRepTerritory.pending, (state, { payload }) => {
        state.StateAccordingToRegion = [];
        state.CityInStateData = [];
      })
      .addCase(getSalesRepTerritory.fulfilled, (state, { payload }) => {
        state.SalesRepTerritoryData = payload;
        state.StateAccordingToRegion = [];
        state.CityInStateData = [];
      })
      .addCase(getStatesAccordingToRegion.fulfilled, (state, { payload }) => {
        state.StateAccordingToRegion = payload;
      }) //getSalesRep
      .addCase(getSalesRep.fulfilled, (state, { payload }) => {
        state.SalesRep = payload;
      })  //getJuniors
      .addCase(getJuniors.fulfilled, (state, { payload }) => {
        state.JuniorsData = payload;
      }); 
  },
});

export const { handleStateData } = ReportsSlice?.reducer;

export default ReportsSlice?.reducer;
