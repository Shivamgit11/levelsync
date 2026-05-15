import React, { Fragment, Suspense } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "../Dashboard";
import { useDispatch, useSelector } from "react-redux";
import PredefinedModal from "../Common/Modals/CommonModal/CommonModal2";
import { setIsOpen } from "../../utils/Store/Modal/ModalSlice";
import SpinnerLoader from "../Common/Spinner";
import UserGeoLocation from "../Browse/BrowseUserGeolocation";
import CreateTemplate from "../Action/CreateTemplate";
import BrowseSmsEmailCount from "../Browse/BrowseSmsEmailCount";
import BrowseTemplate from "../Browse/BrowseTemplates";
import BrowseAddressLebel from "../Browse/BrowseAddressLebel";
import AutomatedBooks from "../Action/AutomatedBooks";
import AutomatedContacts from "../Action/AutomatedContacts";
import DashboardMarketing from "../Dashboard/DashboardMarketing";
import BrowseInsidePreview from "../Browse/BrowseInsidePreview";

// Lazy load components
const SelfReport = React.lazy(() => import("../Reports/Selfreport"));
const Subordinates = React.lazy(() => import("../Reports/Subordinatesreport"));
const ActionBook = React.lazy(() => import("../Action/ActionBook"));
const ActionBookrequestForm = React.lazy(() =>
  import("../Action/ActionBookrequestForm")
);
const BrowseLogs = React.lazy(() => import("../Browse/BrowseLogs"));
const BrowsePreviewLogs = React.lazy(() => import('../Browse/BrowsePreview'))
const AddInstitute = React.lazy(() => import("../Action/AddInstitute"));
const ActionUniversity = React.lazy(() => import("../Action/ActionUniversity"));
const CityComponentAction = React.lazy(() => import("../Action/ActionCity"));
const ActionContact = React.lazy(() => import("../Action/ActionContact"));
const CourseComponent = React.lazy(() => import("../Action/ActionCourse"));
const ActionDepartMent = React.lazy(() => import("../Action/ActionDepartment"));
const ActionLevel = React.lazy(() => import("../Action/ActionLevel"));
const BookAdoption = React.lazy(() => import("../Action/BookAdoption"));
const AssignMeeting = React.lazy(() => import("../Action/AssignMeeting"));
const ChannelPartner = React.lazy(() => import("../Action/ChannelPartner"));
const EsampleComponent = React.lazy(() => import("../Action/Esample"));
const NewFollowUpCall = React.lazy(() => import("../Action/NewFollowUpCalls"));
const RequestBookCmp = React.lazy(() => import("../Action/Requestbook"));
const SalesPipeLine = React.lazy(() => import("../Action/SalesPipeline"));
const ScheduleMeeting = React.lazy(() => import("../Action/Schedulemeeting"));
const BrowseBooks = React.lazy(() => import("../Browse/BooksBrowse"));
const BrowseBooksAdoption = React.lazy(() =>
  import("../Browse/BrowseBookAdoption")
);
const BrowseChannelpartner = React.lazy(() =>
  import("../Browse/BrowseChannelpartner")
);
const BrowseContact = React.lazy(() => import("../Browse/BrowseContact"));
const BrowseCourse = React.lazy(() => import("../Browse/BrowseCourse"));
const BrowseDepartment = React.lazy(() => import("../Browse/BrowseDepartment"));
const BrowseInstitute = React.lazy(() => import("../Browse/BrowseInstitute"));
const BrowseInventory = React.lazy(() => import("../Browse/BrowseInventory"));
const BrowseNew_Follow_Up_Call = React.lazy(() =>
  import("../Browse/BrowseNew_Followupcall")
);
const BrowseUniversity = React.lazy(() => import("../Browse/BrowseUniversity"));
const BrowseSalesPipeline = React.lazy(() =>
  import("../Browse/Browsesalespipeline")
);
const RequestMultipleBooks = React.lazy(() =>
  import("../Action/RequestMultipleBooks")
);
const BrowseLevels = React.lazy(() => import("../Browse/BrowseLevels"));
const EditBook = React.lazy(() => import("../Browse/BrowseBookEdit"));
const ActionAddUser = React.lazy(() => import("../../pages/AddUser"));
const BrowseUsers = React.lazy(() =>
  import("../../components/Browse/BrowseUsers")
);
const AddRole = React.lazy(() => import("../../pages/AddRoles"));
const BrowseDistributor = React.lazy(() =>
  import("../../components/Browse/BrowseDistributor")
);
const SelfInventory = React.lazy(() =>
  import("../../components/Reports/SelfReport/SelfInventory")
);
const PlannedVsActual = React.lazy(() =>
  import("../../components/Reports/SelfReport/PlannedVsActual")
);
const BookAdoptionReport = React.lazy(() =>
  import("../../components/Reports/SelfReport/BookAdoptionReport")
);
const SampledReport = React.lazy(() =>
  import("../../components/Reports/SelfReport/SampleReport")
);
const CallReport = React.lazy(() =>
  import("../../components/Reports/SelfReport/CallReport")
);
const TItleWiseAdoptionReport = React.lazy(() =>
  import("../../components/Reports/SelfReport/TitleWiseAdoptionReport")
);
const TitleWiseSamplingReport = React.lazy(() =>
  import("../../components/Reports/SelfReport/TitleWiseSampling")
);
const InstituteWiseReport = React.lazy(() =>
  import("../../components/Reports/SelfReport/InstituteWiseReport")
);
const BrowseLastAccess = React.lazy(() =>
  import("../../components/Browse/BrowseLastAccess")
);
const RepWiseReport = React.lazy(() =>
  import("../../components/Reports/CountryReport/RepWiseReport")
);
const TerritoriesWiseReport = React.lazy(() =>
  import("../../components/Reports/CountryReport/TerritoriesWiseReport")
);
const InstituteWiseInfoReport = React.lazy(() =>
  import("../../components/Reports/CountryReport/InstituteInfoReport")
);
const SelfInventoryReport = React.lazy(() =>
  import("../../components/Reports/CountryReport/SelfInventoryReport")
);
const Sub_Book_Adoption_Report = React.lazy(() =>
  import("../../components/Reports/SubOrdinatesReport/SubBookAdoptionReport")
);
const Sub_Call_Report = React.lazy(() =>
  import("../../components/Reports/SubOrdinatesReport/SubCallReport")
);
const Sub_SalesPipe_Line_Report = React.lazy(() =>
  import("../../components/Reports/SubOrdinatesReport/SubSalesPipelineReport")
);
const BrowseFUllFillInventory = React.lazy(() =>
  import("../../components/Browse/BrowseFullFillInventory")
);
const BrowseUserProductivity = React.lazy(() =>
  import("../../components/Browse/BroweUserProductivity")
);

const WrapperComponent = () => {
  const isModalOpen = useSelector((state) => state.modal.isModalOpen);
  const modalData = useSelector((state) => state.modal.modalData);
  const modalBody = useSelector((state) => state.modal.modalBody);
  const dispatch = useDispatch();
  const { permissions } = useSelector((state) => state.auth);
  const lazyRoutesdata = [
    {
      path: "/dashboard",
      component: Dashboard,
      accessor: [
        "DASHBOARD SR",
        "DASHBOARD HQ",
        "DASHBOARD AM",
        "DASHBOARD RM",
      ],
    },
    {
      path: "/reports/self",
      component: SelfReport,
      accessor: ["DASHBOARD HQ", "DASHBOARD SR", "BROWSE"],
    },
    {
      path: "/reports/subordinates",
      component: Subordinates,
      accessor: ["MGR REPORTS"],
    },
    { path: "call/execute", component: NewFollowUpCall, accessor: ["ADD CSP"] },
    {
      path: "call/discover-call",
      component: BrowseNew_Follow_Up_Call,
      accessor: ["View CSP"],
    },

    {
      path: "action/schedulemeeting",
      component: ScheduleMeeting,
      accessor: ["ADD ADOPT"],
    },
    { path: "action/bookrequest", component: RequestBookCmp },
    {
      path: "action/assignmeeting",
      component: AssignMeeting,
      accessor: ["ASSIGN MEETING"],
    },
    {
      path: "action/esample",
      component: EsampleComponent,
      accessor: ["E SAMPLE"],
    },
    {
      path: "action/channelpartner",
      component: ChannelPartner,
      accessor: ["REQUEST DISTRIBUTOR", "ADD DISTRIBUTOR"],
    },
    { path: "action/bookadoption", component: BookAdoption },
    {
      path: "action/city",
      component: CityComponentAction,
      accessor: ["ADD CITY"],
    },
    {
      path: "action/department",
      component: ActionDepartMent,
      accessor: ["REQUEST DEPARTMENT", "ADD DEPARTMENT"],
    },
    {
      path: "action/contact",
      component: ActionContact,
      accessor: ["ADD CONTACT", "EDIT CONTACT"],
    },
    {
      path: "action/salespipeline",
      component: SalesPipeLine,
      accessor: ["SALES PIPELINE", "SALES PIPELINE"],
    },
    {
      path: "action/course",
      component: CourseComponent,
      accessor: ["REQUEST COURSE", "ADD COURSE"],
    },
    {
      path: "action/addlevel",
      component: ActionLevel,
      accessor: ["ADD LEVELONE"],
    },
    { path: "action/addbook", component: ActionBook, accessor: ["ADD BOOK"] },
    {
      path: "action/university",
      component: ActionUniversity,
      accessor: ["REQUEST UNIVERSITY", "ADD UNIVERSITY"],
    },
    {
      path: "action/institute",
      component: AddInstitute,
      accessor: ["REQUEST INSTITUTE", "ADD INSTITUTE"],
    },
    {
      path: "action/automated-book",
      component: AutomatedBooks,
      accessor: ["AUTOMATE BOOK"],
    },
    {
      path: "action/automated-contact",
      component: AutomatedContacts,
      accessor: ["AUTOMATE CONTACT"],
    },
    {
      path: "action/requestmultiplebooks",
      component: RequestMultipleBooks,
      accessor: ["REQUEST BOOK"],
    },
    {
      path: "action/templates",
      component: CreateTemplate,
      accessor: ["DASHBOARD MARKETING"],
    },
    { path: "action/bookrequestfrom", component: RequestMultipleBooks },
    { path: "action/bookrequestform", component: ActionBookrequestForm },
    {
      path: "action/add-user",
      component: ActionAddUser,
      accessor: ["ADD USER"],
    },
    { path: "action/add-role", component: AddRole, accessor: ["ADD ROLE"] },
    {
      path: "browse/address-label",
      component: BrowseAddressLebel,
      accessor: ["DOWNLOAD LABELS"],
    },
    { path: "browse/books", component: BrowseBooks, accessor: ["BROWSE BOOK"] },
    {
      path: "browse/university",
      component: BrowseUniversity,
      accessor: ["BROWSE UNIV/INST/DEPT/COURSE"],
    },
    {
      path: "browse/institute",
      component: BrowseInstitute,
      accessor: ["BROWSE UNIV/INST/DEPT/COURSE"],
    },
    {
      path: "browse/department",
      component: BrowseDepartment,
      accessor: ["BROWSE UNIV/INST/DEPT/COURSE"],
    },
    {
      path: "browse/course",
      component: BrowseCourse,
      accessor: ["BROWSE UNIV/INST/DEPT/COURSE"],
    },
    { path: "browse/channelpartner", component: BrowseChannelpartner },
    {
      path: "browse/contacts",
      component: BrowseContact,
      accessor: ["BROWSE CONTACTS"],
    },
    {
      path: "browse/inventory",
      component: BrowseInventory,
      accessor: ["VIEW SELF INVENTORY"],
    }, //browse/fullfill-inventory
    {
      path: "browse/fullfill-inventory",
      component: BrowseFUllFillInventory,
      accessor: ["VIEW FULLFILLMENT INVENTORY"],
    },
    {
      path: "browse/salespipeline",
      component: BrowseSalesPipeline,
      accessor: ["SHOW PIPELINE"],
    },
    {
      path: "browse/logs",
      component: BrowseLogs,
      accessor: ["Logs"],
    },
    {
      component: BrowsePreviewLogs,
      path: "browse/preview-logs",
      accessor: ["Logs"],
    },
    {
      component: BrowseInsidePreview,
      path: "browse/preview-logs/:id",
      accessor: ["Logs"],
    },
    {
      path: "browse/bookadoption",
      component: BrowseBooksAdoption,
      accessor: ["SHOW ADOPT"],
    },

    {
      path: "browse/level1",
      component: BrowseLevels,
      accessor: ["BROWSE LEVELONE"],
    },
    {
      path: "browse/level2",
      component: BrowseLevels,
      accessor: ["BROWSE LEVELONE"],
    },
    {
      path: "browse/level3",
      component: BrowseLevels,
      accessor: ["BROWSE LEVELONE"],
    },
    {
      path: "browse/level4",
      component: BrowseLevels,
      accessor: ["BROWSE LEVELONE"],
    },
    {
      path: "browse/major",
      component: BrowseLevels,
      accessor: ["BROWSE LEVELONE"],
    },
    {
      path: "browse/minor",
      component: BrowseLevels,
      accessor: ["BROWSE LEVELONE"],
    },
    { path: "browse/editbook", component: EditBook, accessor: ["BROWSE BOOK"] },
    {
      path: "browse/activate-user",
      component: BrowseUsers,
      accessor: ["SHOW DEACTIVE USER"],
    },
    { path: "browse/users", component: BrowseUsers, accessor: ["BROWSE USER"] }, //activate-user
    {
      path: "browse/distributor",
      component: BrowseDistributor,
      accessor: ["BROWSE DISTRIBUTOR", "BROWSE"],
    },
    {
      path: "browse/count-sms-email",
      component: BrowseSmsEmailCount,
      accessor: ["DASHBOARD MARKETING"],
    },
    {
      path: "browse/last-access",
      component: BrowseLastAccess,
      accessor: ["LAST ACCESS"],
    }, //
    {
      path: "browse/browse/user-productivity",
      component: BrowseUserProductivity,
      accessor: ["User Productivity"],
    },
    {
      path: "browse/browse/user-usergeolcation",
      component: UserGeoLocation,
      accessor: ["GPS VIEW"],
    },
    {
      path: "reports/self/selfinventory",
      component: SelfInventory,
      accessor: ["SR REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/self/plannedvsactualcoverage",
      component: PlannedVsActual,
      accessor: ["SR REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/self/bookadoptionreport",
      component: BookAdoptionReport,
      accessor: ["SR REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/self/sampledreport",
      component: SampledReport,
      accessor: ["SR REPORTS", "DASHBOARD HQ"],
    }, //
    {
      path: "browse/browse-templates",
      component: BrowseTemplate,
      accessor: ["DASHBOARD MARKETING"],
    },
    {
      path: "reports/self/callreport",
      component: CallReport,
      accessor: ["SR REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/self/tilewiseadoption",
      component: TItleWiseAdoptionReport,
      accessor: ["SR REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/self/titlewisesampling",
      component: TitleWiseSamplingReport,
      accessor: ["SR REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/self/instwise",
      component: InstituteWiseReport,
      accessor: ["SR REPORTS", "DASHBOARD HQ"],
    },

    {
      path: "reports/country/titlewisesampling",
      component: TitleWiseSamplingReport,
      accessor: ["COUNTRY REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/country/tilewiseadoption",
      component: TItleWiseAdoptionReport,
      accessor: ["COUNTRY REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/country/repwise",
      component: RepWiseReport,
      accessor: ["COUNTRY REPORTS", "DASHBOARD HQ"],
    }, //TerritoriesWiseReport
    {
      path: "reports/country/territory-wise",
      component: TerritoriesWiseReport,
      accessor: ["COUNTRY REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/country/institute-info",
      component: InstituteWiseInfoReport,
      accessor: ["COUNTRY REPORTS", "DASHBOARD HQ"],
    },

    {
      path: "reports/country/sampled-report",
      component: SampledReport,
      accessor: ["COUNTRY REPORTS", "DASHBOARD HQ"],
    },
    {
      path: "reports/country/selfinventory",
      component: SelfInventoryReport,
      accessor: ["COUNTRY REPORTS", "DASHBOARD HQ"],
    },
    { path: "reports/subordinates/sampled-report", component: SampledReport },
    {
      path: "reports/subordinates/book-adoption-report",
      component: Sub_Book_Adoption_Report,
      accessor: ["MGR REPORTS"],
    },
    {
      path: "reports/subordinates/callreport",
      component: Sub_Call_Report,
      accessor: ["MGR REPORTS"],
    }, //plannedvsactualcoverage
    {
      path: "reports/subordinates/plannedvsactualcoverage",
      component: PlannedVsActual,
      accessor: ["MGR REPORTS"],
    },
    {
      path: "reports/subordinates/repwise",
      component: RepWiseReport,
      accessor: ["MGR REPORTS"],
    },
    {
      path: "reports/subordinates/sales-pipeline-report",
      component: Sub_SalesPipe_Line_Report,
      accessor: ["MGR REPORTS"],
    },
    {
      path: "reports/subordinates/self-inventory-report",
      component: SelfInventoryReport,
      accessor: ["MGR REPORTS"],
    },
    {
      path: "reports/subordinates/tilewiseadoption",
      component: TItleWiseAdoptionReport,
      accessor: ["MGR REPORTS"],
    },
    {
      path: "reports/subordinates/titlewisesampling",
      component: TitleWiseSamplingReport,
      accessor: ["MGR REPORTS"],
    },
  ];
  return (
    <Fragment>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        {/* <Route path="/dashboard" exact element={<Dashboard />} /> */}

        {lazyRoutesdata.map((route) => {
          if (!route?.accessor) {
            return (
              <Route
                key={route.path}
                path={route.path}
                element={
                  <Suspense
                    fallback={
                      <div>
                        <SpinnerLoader loading={true} />
                      </div>
                    }
                  >
                    <route.component />
                  </Suspense>
                }
              />
            );
          }
          const hasAccess = route?.accessor?.some((value) =>
            permissions?.includes(value)
          );
          return hasAccess ? (
            <Route
              key={route.path}
              path={route.path}
              element={
                <Suspense
                  fallback={
                    <div className="mt-[25%]">
                      <SpinnerLoader loading={true} />
                    </div>
                  }
                >
                  <route.component />
                </Suspense>
              }
            />
          ) : null;
        })}
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/dashboard/:id" exact element={<Dashboard />} />
        <Route path="/marketing-control" element={<DashboardMarketing />} />
        <Route path="/marketing-control/:id" element={<DashboardMarketing />} />
        <Route
          path="*"
          element={
            <div>
              <div className="bg-[#F5F5F5] flex items-center justify-center h-[80vh]">
                <div className="text-center">
                  <h1 className="text-9xl font-bold text-[#000000]">404</h1>
                  <p className="text-2xl md:text-3xl font-light text-[#454545] mt-4">
                    Oops! The page you're looking for doesn't exist.
                  </p>
                  <p className="mt-2 text-[#454545]">
                    It looks like you took a wrong turn. Don't worry, it happens
                    to the best of us!
                  </p>

                  <Link to="/dashboard">
                    {" "}
                    <div className="normalbuttondesing mt-2">
                      Back to Homepage
                    </div>{" "}
                  </Link>
                </div>
              </div>
            </div>
          }
        />
      </Routes>
      <PredefinedModal
        Header={modalData?.header}
        OPENPOPUP={isModalOpen}
        CONTENT={modalBody}
        MAXWIDTH={modalData?.size ?? 1000}
        HANDLECLSOEPOPUP={() => {
          dispatch(setIsOpen(false));
        }}
      />
    </Fragment>
  );
};

export default WrapperComponent;
