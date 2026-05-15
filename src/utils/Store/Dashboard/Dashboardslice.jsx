import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  COMMON_API_GET_FUNCTION,
  COMMON_API_PUT_FUNCTION,
} from "../../Services/apifunction";
import {
  DASHBOARD_AM_APPROVE_PENDING_REQUEST,
  DASHBOARD_AM_APPROVE_TEAMS_ACTIVITY,
  DASHBOARD_AM_BOOK_SHELF,
  DASHBOARD_AM_ENTITY_REQUEST,
  DASHBOARD_AM_MISSED_ACTIVITY,
  DASHBOARD_AM_MY_COVERAGE,
  DASHBOARD_AM_SETTLED_QUANTITY,
  DASHBOARD_AM_TEAMS_COVERAGE_PLAN,
  DASHBOARD_HQ_DATA,
  DASHBOARD_HQ_DATA_CHANNEL_CITY,
  DASHBOARD_HQ_DATA_CHANNEL_DEPARTMENT,
  DASHBOARD_HQ_DATA_CHANNEL_PARTNER,
  DASHBOARD_HQ_DATA_COURSE,
  DASHBOARD_HQ_DATA_INSTITUTE,
  DASHBOARD_HQ_DATA_UNIVERSITY,
  DASHBOARD_RM_APPROVE_PENDING_REQUEST,
  DASHBOARD_RM_APPROVE_TEAMS_ACTIVITY,
  DASHBOARD_RM_BOOK_SHELF,
  DASHBOARD_RM_ENTITY_REQUEST,
  DASHBOARD_RM_MISSED_ACTIVITY,
  DASHBOARD_RM_MY_COVERAGE,
  DASHBOARD_RM_SETTLED_QUANTITY,
  DASHBOARD_SR_BOOK_SHELF,
  DASHBOARD_SR_ENTITY_REQUEST,
  DASHBOARD_SR_MISSED_ACTIVITY,
  DASHBOARD_SR_MY_COVERAGE,
  DASHBOARD_SR_SETTLED_QUANTITY,
  UPDATE_APPROVE_PENDING_REQUEST,
} from "../../Services/apiroutes";
import moment from "moment";
import { toast } from "react-toastify";

export const getDashboardSrCoveragePlan = createAsyncThunk(
  "dashboard/getDashboardSrCoveragePlan",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: data
          ? `${DASHBOARD_SR_MY_COVERAGE}/${data}`
          : DASHBOARD_SR_MY_COVERAGE,

        ISRETURNABLE: false,
      });

      const resultentity = [];
      result?.object?.forEach((item) => {
        const existing = resultentity?.find(
          (entry) =>
            entry?.instituteName === item?.instituteName &&
            moment(entry?.planDate)?.format("DD MMM YYYY") ===
              moment(item?.planDate)?.format("DD MMM YYYY")
        );

        if (existing) {
          if (!existing?.additional) {
            existing.additional = [];
          }
          existing.additional.push({ ...item });
        } else {
          resultentity.push({ ...item });
        }
      });

      // console.log(resultentity, "resultentity line no 58");

      return resultentity ?? [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboardSrBookShelf = createAsyncThunk(
  "dashboard/getDashboardSrBookShelf",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_SR_BOOK_SHELF,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboardSrMissedActivity = createAsyncThunk(
  "dashboard/getDashboardSrMissedActivity",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_SR_MISSED_ACTIVITY,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboardEntityRequest = createAsyncThunk(
  "dashboard/getDashboardEntityRequest",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_SR_ENTITY_REQUEST,

        ISRETURNABLE: false,
      });

      let sharableData = {
        // ...result?.object,
        EntityRequest: [
          ...(result?.object?.cityList?.map((item) => ({
            ...item,
            label: "City",
          })) || []),
          ...(result?.object?.courseList?.map((item) => ({
            ...item,
            label: "Course",
          })) || []),
          ...(result?.object?.deptList?.map((item) => ({
            ...item,
            label: "Department",
          })) || []),
          ...(result?.object?.distList?.map((item) => ({
            ...item,
            label: "Distributor",
          })) || []),
          ...(result?.object?.instList?.map((item) => ({
            ...item,
            label: "Institute",
          })) || []),
          ...(result?.object?.univList?.map((item) => ({
            ...item,
            label: "University",
          })) || []),
        ],
      };

      return sharableData?.EntityRequest ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getDashboardSettledQuantity = createAsyncThunk(
  "dashboard/getDashboardSettledQuantity",
  async (data, { dispatch, getState }) => {
    try {
      const state = getState();
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: state?.auth?.permissions?.includes("DASHBOARD RM")
          ? DASHBOARD_RM_SETTLED_QUANTITY
          : state?.auth?.permissions?.includes("DASHBOARD AM")
          ? DASHBOARD_AM_SETTLED_QUANTITY
          : DASHBOARD_SR_SETTLED_QUANTITY,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getDashboardHq = createAsyncThunk(
  "dashboard/getDashboardHq",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_HQ_DATA,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getDashboardHqUniversity = createAsyncThunk(
  "dashboard/getDashboardHqUniversity",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_HQ_DATA_UNIVERSITY,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboardHqCourse = createAsyncThunk(
  "dashboard/getDashboardHqCourse",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_HQ_DATA_COURSE,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getDashboardHqInstitute = createAsyncThunk(
  "dashboard/getDashboardHqInstitute",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_HQ_DATA_INSTITUTE,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboardHqChannelPartner = createAsyncThunk(
  "dashboard/getDashboardHqChannelPartner",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_HQ_DATA_CHANNEL_PARTNER,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getDashboardHqChannelDepartment = createAsyncThunk(
  "dashboard/getDashboardHqChannelDepartment",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_HQ_DATA_CHANNEL_DEPARTMENT,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getDashboardHqChannelCity = createAsyncThunk(
  "dashboard/getDashboardHqChannelCity",
  async (data, { dispatch }) => {
    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_HQ_DATA_CHANNEL_CITY,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboardAmCoveragePlan = createAsyncThunk(
  "dashboard/getDashboardAmCoveragePlan",
  async (data, { dispatch, getState }) => {
    const state = getState();

    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: data
          ? `${
              state?.auth?.permissions?.includes("DASHBOARD RM")
                ? DASHBOARD_RM_MY_COVERAGE
                : DASHBOARD_AM_MY_COVERAGE
            }/${data}`
          : state?.auth?.permissions?.includes("DASHBOARD RM")
          ? DASHBOARD_RM_MY_COVERAGE
          : DASHBOARD_AM_MY_COVERAGE,

        ISRETURNABLE: false,
      });

      const resultentity = [];
      result?.object?.forEach((item) => {
        const existing = resultentity?.find(
          (entry) =>
            entry?.instituteName === item?.instituteName &&
            moment(entry?.planDate)?.format("DD MMM YYYY") ===
              moment(item?.planDate)?.format("DD MMM YYYY")
        );

        if (existing) {
          if (!existing?.additional) {
            existing.additional = [];
          }
          existing.additional.push({ ...item });
        } else {
          resultentity.push({ ...item });
        }
      });
      return resultentity ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const getDashboardAmBookShelf = createAsyncThunk(
  "dashboard/getDashboardAmBookShelf",
  async (data, { dispatch, getState }) => {
    const state = getState();

    try {
      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: state?.auth?.permissions?.includes("DASHBOARD RM")
          ? DASHBOARD_RM_BOOK_SHELF
          : DASHBOARD_AM_BOOK_SHELF,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboarAmMissedActivity = createAsyncThunk(
  "dashboard/getDashboarAmMissedActivity",
  async (data, { dispatch, getState }) => {
    try {
      const state = getState();

      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: state?.auth?.permissions?.includes("DASHBOARD RM")
          ? DASHBOARD_RM_MISSED_ACTIVITY
          : DASHBOARD_AM_MISSED_ACTIVITY,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboarAmApprovePendingRequest = createAsyncThunk(
  "dashboard/getDashboarAmApprovePendingRequest",
  async (data, { dispatch, getState }) => {
    try {
      const state = getState();

      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: state?.auth?.permissions?.includes("DASHBOARD RM")
          ? DASHBOARD_RM_APPROVE_PENDING_REQUEST
          : DASHBOARD_AM_APPROVE_PENDING_REQUEST,

        ISRETURNABLE: false,
      });

      let transformedData = Object.entries(result?.object).map(
        ([key, value]) => ({
          value: key, // Renamed from 'value' to 'key' to avoid confusion
          additional: Array.isArray(value)
            ? value.map((item) => ({
                ...item,
                requestedByValue: item?.requestedBy,
              }))
            : [], // Default to an empty array if 'value' is not an array
        })
      );

      return transformedData ?? [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboardAmTeamsActivity = createAsyncThunk(
  "dashboard/getDashboardAmTeamsActivity",
  async (data, { dispatch, getState }) => {
    try {
      const state = getState();

      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: state?.auth?.permissions?.includes("DASHBOARD RM")
          ? DASHBOARD_RM_APPROVE_TEAMS_ACTIVITY
          : DASHBOARD_AM_APPROVE_TEAMS_ACTIVITY,

        ISRETURNABLE: false,
      });

      return result?.object ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboardAmEntityRequest = createAsyncThunk(
  "dashboard/getDashboardAmEntityRequest",
  async (data, { dispatch, getState }) => {
    try {
      const state = getState();

      // dispatch(handleBrowsBookLoading(true));
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: state?.auth?.permissions?.includes("DASHBOARD RM")
          ? DASHBOARD_RM_ENTITY_REQUEST
          : DASHBOARD_AM_ENTITY_REQUEST,

        ISRETURNABLE: false,
      });

      let sharableData = {
        // ...result?.object,
        EntityRequest: [
          ...(result?.object?.cityList?.map((item) => ({
            ...item,
            label: "City",
          })) || []),
          ...(result?.object?.courseList?.map((item) => ({
            ...item,
            label: "Course",
          })) || []),
          ...(result?.object?.deptList?.map((item) => ({
            ...item,
            label: "Department",
          })) || []),
          ...(result?.object?.distList?.map((item) => ({
            ...item,
            label: "Distributor",
          })) || []),
          ...(result?.object?.instList?.map((item) => ({
            ...item,
            label: "Institute",
          })) || []),
          ...(result?.object?.univList?.map((item) => ({
            ...item,
            label: "University",
          })) || []),
        ],
      };

      return sharableData?.EntityRequest ?? [];
      return [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const getDashboardAmTeamsCoveragePlan = createAsyncThunk(
  "dashboard/getDashboardAmTeamsCoveragePlan",
  async (data, { dispatch }) => {
    try {
      const result = await COMMON_API_GET_FUNCTION({
        UrlPath: DASHBOARD_AM_TEAMS_COVERAGE_PLAN,

        ISRETURNABLE: false,
      });

      let transformedData = Object.entries(result?.object).map(
        ([key, value]) => ({
          value: key,
          additional: Array.isArray(value)
            ? value.map((item) => ({
                ...item,
                requestedByValue: item?.requestedBy,
              }))
            : [],
        })
      );

      return transformedData ?? [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);

export const approveOrRejectPendingRequest = createAsyncThunk(
  "dashboard/approveOrRejectPendingRequest",
  async ({ action, bookRequestId }, { dispatch }) => {
    try {
      const result = await COMMON_API_PUT_FUNCTION({
        UrlPath: UPDATE_APPROVE_PENDING_REQUEST,
        TYPE: "body",
        ISRETURNABLE: false,
        DATA: {
          action: `${action}`,
          bookRequestId: [bookRequestId],
        },
      });

      if (result) {
        toast.success(result?.res?.message);
        dispatch(getDashboarAmApprovePendingRequest());
      }

      return result?.object ?? [];
    } catch (error) {
      toast.error(error.message);
    }
  }
);
export const DashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    loading: false,
    StateData: [],
    dashboardData: {
      "Coverage Plan": [],
      BookRequests: [],
      MissedActivity: [],
      EntityRequest: [],
      settledquantity: [],
      ApprovePendingRequest: [],
      TeamsActivity: [],
      TeamsCoverage: [],
    },
    dashboardDataloading: {
      "Coverage Plan": false,
      BookRequests: false,
      MissedActivity: false,
      EntityRequest: false,
      settledquantity: false,
      ApprovePendingRequest: false,
      TeamsActivity: false,
      TeamsCoverage: false,
      approverejectloadig: false,
    },
  },
  reducers: {
    handleStateData: (state, action) => {
      state.StateData = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getDashboardSrCoveragePlan.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          "Coverage Plan": true,
        };
      })
      .addCase(getDashboardSrCoveragePlan.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          "Coverage Plan": payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          "Coverage Plan": false,
        };
      })
      .addCase(getDashboardSrCoveragePlan.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          "Coverage Plan": false,
        };
      })
      .addCase(getDashboardSrBookShelf.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          BookRequests: true,
        };
      })
      .addCase(getDashboardSrBookShelf.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          BookRequests: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          BookRequests: false,
        };
      })
      .addCase(getDashboardSrBookShelf.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          BookRequests: false,
        };
      })
      .addCase(getDashboardSrMissedActivity.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          MissedActivity: true,
        };
      })
      .addCase(getDashboardSrMissedActivity.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          MissedActivity: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          MissedActivity: false,
        };
      })
      .addCase(getDashboardSrMissedActivity.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          MissedActivity: false,
        };
      })
      .addCase(getDashboardEntityRequest.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          EntityRequest: true,
        };
      })
      .addCase(getDashboardEntityRequest.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          EntityRequest: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          EntityRequest: false,
        };
      })
      .addCase(getDashboardEntityRequest.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          EntityRequest: false,
        };
      })
      .addCase(getDashboardSettledQuantity.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          settledquantity: true,
        };
      })
      .addCase(getDashboardSettledQuantity.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          settledquantity: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          settledquantity: false,
        };
      })
      .addCase(getDashboardSettledQuantity.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          settledquantity: false,
        };
      }) //getDashboardHq
      .addCase(getDashboardHq.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          UniversityRequest: true,
          CourseRequest: true,
          InstituteRequest: true,
          DistributorRequest: true,
          DepartmentRequest: true,
          CityRequest: true,
        };
      })
      .addCase(getDashboardHq.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          UniversityRequest: payload?.UniversityRequest,
          CourseRequest: payload?.CourseRequest,
          InstituteRequest: payload?.InstituteRequest,
          DistributorRequest: payload?.DistributorRequest,
          DepartmentRequest: payload?.DepartmentRequest,
          CityRequest: payload?.CityRequest,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          UniversityRequest: false,
          CourseRequest: false,
          InstituteRequest: false,
          DistributorRequest: false,
          DepartmentRequest: false,
          CityRequest: false,
        };
      })
      .addCase(getDashboardHq.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          UniversityRequest: false,
          CourseRequest: false,
          InstituteRequest: false,
          DistributorRequest: false,
          DepartmentRequest: false,
          CityRequest: false,
        };
      })
      //differentiate based dashboard action
      .addCase(getDashboardHqUniversity.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          UniversityRequest: true,
        };
      })
      .addCase(getDashboardHqUniversity.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          UniversityRequest: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          UniversityRequest: false,
        };
      })
      .addCase(getDashboardHqUniversity.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          UniversityRequest: false,
        };
      }) //getDashboardHqCourse
      .addCase(getDashboardHqCourse.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          CourseRequest: true,
        };
      })
      .addCase(getDashboardHqCourse.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          CourseRequest: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          CourseRequest: false,
        };
      })
      .addCase(getDashboardHqCourse.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          CourseRequest: false,
        };
      }) //getDashboardHqInstitute
      .addCase(getDashboardHqInstitute.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          InstituteRequest: true,
        };
      })
      .addCase(getDashboardHqInstitute.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          InstituteRequest: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          InstituteRequest: false,
        };
      })
      .addCase(getDashboardHqInstitute.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          InstituteRequest: false,
        };
      }) //getDashboardHqChannelPartner
      .addCase(getDashboardHqChannelPartner.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          DistributorRequest: true,
        };
      })
      .addCase(getDashboardHqChannelPartner.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          DistributorRequest: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          DistributorRequest: false,
        };
      })
      .addCase(getDashboardHqChannelPartner.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          DistributorRequest: false,
        };
      }) //getDashboardHqChannelDepartment
      .addCase(getDashboardHqChannelDepartment.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          DepartmentRequest: true,
        };
      })
      .addCase(
        getDashboardHqChannelDepartment.fulfilled,
        (state, { payload }) => {
          state.dashboardData = {
            ...state?.dashboardData,
            DepartmentRequest: payload,
          };
          state.dashboardDataloading = {
            ...state?.dashboardDataloading,
            DepartmentRequest: false,
          };
        }
      )
      .addCase(getDashboardHqChannelDepartment.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          DepartmentRequest: false,
        };
      }) //getDashboardHqChannelCity
      .addCase(getDashboardHqChannelCity.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          CityRequest: true,
        };
      })
      .addCase(getDashboardHqChannelCity.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          CityRequest: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          CityRequest: false,
        };
      })
      .addCase(getDashboardHqChannelCity.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          CityRequest: false,
        };
      })
      .addCase(getDashboardAmCoveragePlan.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          "Coverage Plan": true,
        };
      })
      .addCase(getDashboardAmCoveragePlan.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          "Coverage Plan": payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          "Coverage Plan": false,
        };
      })
      .addCase(getDashboardAmCoveragePlan.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          "Coverage Plan": false,
        };
      })
      .addCase(getDashboardAmBookShelf.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          BookRequests: true,
        };
      })
      .addCase(getDashboardAmBookShelf.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          BookRequests: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          BookRequests: false,
        };
      })
      .addCase(getDashboardAmBookShelf.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          BookRequests: false,
        };
      })
      .addCase(getDashboarAmMissedActivity.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          MissedActivity: true,
        };
      })
      .addCase(getDashboarAmMissedActivity.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          MissedActivity: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          MissedActivity: false,
        };
      })
      .addCase(getDashboarAmMissedActivity.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          MissedActivity: false,
        };
      }) //getDashboarAmApprovePendingRequest
      .addCase(getDashboarAmApprovePendingRequest.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          ApprovePendingRequest: true,
        };
      })
      .addCase(
        getDashboarAmApprovePendingRequest.fulfilled,
        (state, { payload }) => {
          state.dashboardData = {
            ...state?.dashboardData,
            ApprovePendingRequest: payload,
          };
          state.dashboardDataloading = {
            ...state?.dashboardDataloading,
            ApprovePendingRequest: false,
          };
        }
      )
      .addCase(getDashboarAmApprovePendingRequest.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          ApprovePendingRequest: false,
        };
      }) //getDashboardAmTeamsActivity

      .addCase(getDashboardAmTeamsActivity.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          TeamsActivity: true,
        };
      })
      .addCase(getDashboardAmTeamsActivity.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          TeamsActivity: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          TeamsActivity: false,
        };
      })
      .addCase(getDashboardAmTeamsActivity.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          TeamsActivity: false,
        };
      })
      .addCase(getDashboardAmEntityRequest.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          EntityRequest: true,
        };
      })
      .addCase(getDashboardAmEntityRequest.fulfilled, (state, { payload }) => {
        state.dashboardData = {
          ...state?.dashboardData,
          EntityRequest: payload,
        };
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          EntityRequest: false,
        };
      })
      .addCase(getDashboardAmEntityRequest.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          EntityRequest: false,
        };
      }) //getDashboardAmTeamsCoveragePlan
      .addCase(getDashboardAmTeamsCoveragePlan.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          TeamsCoverage: true,
        };
      })
      .addCase(
        getDashboardAmTeamsCoveragePlan.fulfilled,
        (state, { payload }) => {
          state.dashboardData = {
            ...state?.dashboardData,
            TeamsCoverage: payload,
          };
          state.dashboardDataloading = {
            ...state?.dashboardDataloading,
            TeamsCoverage: false,
          };
        }
      )
      .addCase(getDashboardAmTeamsCoveragePlan.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          TeamsCoverage: false,
        };
      }) //approveOrRejectPendingRequest
      .addCase(approveOrRejectPendingRequest.pending, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          approverejectloadig: true,
        };
      })
      .addCase(
        approveOrRejectPendingRequest.fulfilled,
        (state, { payload }) => {
          state.dashboardDataloading = {
            ...state?.dashboardDataloading,
            approverejectloadig: false,
          };
        }
      )
      .addCase(approveOrRejectPendingRequest.rejected, (state) => {
        state.dashboardDataloading = {
          ...state?.dashboardDataloading,
          approverejectloadig: false,
        };
      });
  },
});

export const { handleStateData } = DashboardSlice?.reducer;

export default DashboardSlice?.reducer;
