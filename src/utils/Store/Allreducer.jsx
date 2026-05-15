import Actionslice from "./Action/Actionslice";
import AuthSlice from "./Authentication/AuthSlice";
import BrowseSlice from "./Browse/BrowseSlice";
import DashboardSlice from "./Dashboard/Dashboardslice";
import ModalSlice from "./Modal/ModalSlice";
import ReportsSlice from "./Reports/Reportsslice";

const AllReducers = {
  auth: AuthSlice,
  action: Actionslice,
  browse: BrowseSlice,
  modal: ModalSlice,
  dashboard: DashboardSlice,
  reports: ReportsSlice,
};

export default AllReducers;
