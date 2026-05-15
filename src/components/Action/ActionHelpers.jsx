import { generateYearOptions } from "../../utils/Helpers/function";
import { getAutoSuggestDataForAddBook } from "../../utils/Services/apifunction";

export const newfollowupformdata = [
  {
    label: "Professor Name",
    type: "input",
    placeholder: "Add professor name",
    name: "professorname",
  },

  {
    label: "Institute Name",
    type: "input",
    placeholder: "Add Institute name",
    name: "institutename",
  },
  {
    label: "Department",
    type: "input",
    placeholder: "Add Department",
    name: "department",
  },
  {
    label: "email",
    type: "email",
    placeholder: "Add email",
    name: "email",
  },
  {
    label: "Mobile Number",
    type: "input",
    placeholder: "Add Mobile Number",
    name: "mobilenumber",
  },
  {
    label: "Title Promoted",
    type: "input",
    placeholder: "Add Title Promoted",
    name: "titlepromoted",
  },
  {
    SubHeading: true,
    SubHeadingName: "Other Titles",
  },
  {
    label: "Other Promoted Title",
    type: "input",
    placeholder: "Add Other Promoted Title",
    name: "othertitlepromoted",
  },
  {
    label: "Course",
    type: "input",
    placeholder: "Add Course",
    name: "course",
  },
  {
    label: "Meeting Date",
    type: "date",
    placeholder: "Add Meeting Date",
    name: "meetingdata",
  },
  {
    label: "Note",
    type: "input",
    placeholder: "Add Note",
    name: "note",
  },
  {
    label: "Enrollment",
    type: "input",
    placeholder: "Add Enrollment",
    name: "enrollment",
  },
  {
    label: "Potential",
    type: "input",
    placeholder: "Add Enrollment",
    name: "enrollment",
  },
  {
    label: "Select Potential",
    type: "select",
    placeholder: "select option",
    name: "potentialauthor",
    options: [
      {
        select: true,
        name: "Select Potential Author/Reviewer(if applicable)",
      },
      {
        select: false,
        name: "Potential Author",
      },
      {
        select: false,
        name: "Potential Reviewer",
      },
      {
        select: false,
        name: "Both",
      },
    ],
  },
  {
    label: "Select Status",
    type: "select",
    placeholder: "select option",
    name: "selectstatus",
    options: [
      {
        select: true,
        name: "Call Status",
      },
      {
        select: false,
        name: "Open",
      },
      {
        select: false,
        name: "Closed",
      },
    ],
  },
  {
    SubHeading: true,
    SubHeadingName: "TITLE IN USE",
  },
  {
    usenew: true,
  },
];

export const schedulemeetingformelements = [
  {
    label: "Professor Name",
    type: "input",
    placeholder: "Add professor name",
    name: "professorname",
  },

  {
    label: "Institute Name",
    type: "input",
    placeholder: "Add Institute name",
    name: "institutename",
  },
  {
    label: "Department",
    type: "input",
    placeholder: "Add Department",
    name: "department",
  },
  {
    label: "Date",
    type: "date",
    placeholder: "Add Date",
    name: "date",
  },
  {
    label: "Note",
    type: "input",
    placeholder: "Add Note",
    name: "note",
  },
];

export const ESampleFormData = [
  {
    label: "Title for e-sampling",
    type: "input",
    placeholder: "Add title..",
    name: "titlenameesampling",
  },
  {
    label: "Professor Name",
    type: "input",
    placeholder: "Add Professor Name..",
    name: "professorname",
  },
];

export const ESampleFormData2 = [
  {
    label: "First Name",
    type: "input",
    placeholder: "Add first name..",
    name: "firstname",
  },
  {
    label: "Last Name",
    type: "input",
    placeholder: "Add last name..",
    name: "lastname",
  },
  {
    label: "Email Address ",
    type: "input",
    placeholder: "Add email address..",
    name: "emailaddress",
  },
  {
    label: "Institute",
    type: "input",
    placeholder: "Add institute..",
    name: "institute",
  },
  {
    label: "Address Line 1",
    type: "input",
    placeholder: "Add address..",
    name: "addressline1",
  },
  {
    label: "Address Line 2",
    type: "input",
    placeholder: "Add address..",
    name: "addressline2",
  },
  {
    label: "City",
    type: "input",
    placeholder: "Add city..",
    name: "citydata",
  },
  {
    label: "State",
    type: "input",
    placeholder: "Add state..",
    name: "statedata",
  },
  {
    label: "Contact Number",
    type: "input",
    placeholder: "Add contact number..",
    name: "contactnumber",
  },
  {
    label: "Pincode",
    type: "input",
    placeholder: "Add pincode..",
    name: "pincode",
  },
];

export const ChannelPartnereFormData = [
  {
    label: "Channel Partner Level 1	",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      {
        select: false,
        name: "Stockist",
      },
      {
        select: false,
        name: "Distributor",
      },
      {
        select: false,
        name: "Retailer",
      },
      {
        select: false,
        name: "Online Distributor",
      },
    ],
  },
  {
    label: "Channel Partner Level 2	",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      {
        select: false,
        name: "Test Prep",
      },
      {
        select: false,
        name: "Trade and Reference",
      },
      {
        select: false,
        name: "Higher Education",
      },
      {
        select: false,
        name: "Library Supplier",
      },
    ],
  },
  {
    label: "Organisation Name",
    type: "input",
    placeholder: "Add organisation name..",
    name: "organisationname",
  },
  {
    label: "Contact Person",
    type: "input",
    placeholder: "Add contact person..",
    name: "contactperson",
  },
  {
    label: "Address Line 1",
    type: "input",
    placeholder: "Add address..",
    name: "addressline1",
  },
  {
    label: "Region",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      {
        select: false,
        name: "All Region",
      },
      {
        select: false,
        name: "North Region",
      },
      {
        select: false,
        name: "East Region",
      },
      {
        select: false,
        name: "Tamil Nadu",
      },
      {
        select: false,
        name: "West Region",
      },
      {
        select: false,
        name: "Andhra Pradesh",
      },
      {
        select: false,
        name: "Nepal",
      },
      {
        select: false,
        name: "Kerala",
      },
      {
        select: false,
        name: "Karnataka",
      },
    ],
  },
  {
    label: "State",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      { id: 1, select: false, name: "Andhra Pradesh", gdpPerCapita: 1500 },
      { id: 2, select: false, name: "Arunachal Pradesh", gdpPerCapita: 1200 },
      { id: 3, select: false, name: "Assam", gdpPerCapita: 1700 },
      { id: 4, select: false, name: "Bihar", gdpPerCapita: 1000 },
      { id: 5, select: false, name: "Chhattisgarh", gdpPerCapita: 1400 },
      { id: 6, select: false, name: "Goa", gdpPerCapita: 5000 },
      { id: 7, select: false, name: "Gujarat", gdpPerCapita: 2500 },
      { id: 8, select: false, name: "Haryana", gdpPerCapita: 3000 },
      { id: 9, select: false, name: "Himachal Pradesh", gdpPerCapita: 2000 },
      { id: 10, select: false, name: "Jharkhand", gdpPerCapita: 1300 },
      { id: 11, select: false, name: "Karnataka", gdpPerCapita: 2200 },
      { id: 12, select: false, name: "Kerala", gdpPerCapita: 4000 },
      { id: 13, select: false, name: "Madhya Pradesh", gdpPerCapita: 1200 },
      { id: 14, select: false, name: "Maharashtra", gdpPerCapita: 3000 },
      { id: 15, select: false, name: "Manipur", gdpPerCapita: 1100 },
      { id: 16, select: false, name: "Meghalaya", gdpPerCapita: 1400 },
      { id: 17, select: false, name: "Mizoram", gdpPerCapita: 1300 },
      { id: 18, select: false, name: "Nagaland", gdpPerCapita: 1200 },
      { id: 19, select: false, name: "Odisha", gdpPerCapita: 1600 },
      { id: 20, select: false, name: "Punjab", gdpPerCapita: 2800 },
      { id: 21, select: false, name: "Rajasthan", gdpPerCapita: 1500 },
      { id: 22, select: false, name: "Sikkim", gdpPerCapita: 3000 },
      { id: 23, select: false, name: "Tamil Nadu", gdpPerCapita: 2500 },
      { id: 24, select: false, name: "Telangana", gdpPerCapita: 2000 },
      { id: 25, select: false, name: "Tripura", gdpPerCapita: 1100 },
      { id: 26, select: false, name: "Uttar Pradesh", gdpPerCapita: 1200 },
      { id: 27, select: false, name: "Uttarakhand", gdpPerCapita: 1800 },
      { id: 28, select: false, name: "West Bengal", gdpPerCapita: 1900 },
      {
        id: 29,
        select: false,
        name: "Andaman and Nicobar Islands",
        gdpPerCapita: 5000,
      },
      { id: 30, select: false, name: "Chandigarh", gdpPerCapita: 4000 },
      {
        id: 31,
        select: false,
        name: "Dadra and Nagar Haveli and Daman and Diu",
        gdpPerCapita: 3500,
      },
      { id: 32, select: false, name: "Lakshadweep", gdpPerCapita: 6000 },
      { id: 33, select: false, name: "Delhi", gdpPerCapita: 4500 },
      { id: 34, select: false, name: "Puducherry", gdpPerCapita: 3200 },
    ],
  },
  {
    label: "City",
    type: "input",
    placeholder: "Add city..",
    name: "city",
  },
  {
    label: "Pincode",
    type: "input",
    placeholder: "Add pincode..",
    name: "pincode",
  },
  {
    label: "Email Address",
    type: "input",
    placeholder: "Add email address..",
    name: "emailaddress",
  },
  {
    label: "Website",
    type: "input",
    placeholder: "Add website..",
    name: "website",
  },
  {
    label: "Contact (e.g. 01123456789)",
    type: "input",
    placeholder: "Add contact..",
    name: "contact",
  },
  {
    label: "Mobile no.",
    type: "input",
    placeholder: "Add mobile no..",
    name: "mobileno",
  },
];

export const BookAdoptionFormData = [
  {
    label: "Select Professor Name",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      {
        select: false,
        name: "Dine chabra",
      },
      {
        select: false,
        name: "Roshan Roy",
      },
      {
        select: false,
        name: "Shivam Rauniyaar",
      },
      {
        select: false,
        name: "Aakash Gupta",
      },
    ],
  },
  {
    label: "University/Institute",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      {
        select: false,
        name: "IIT DELHI",
      },
      {
        select: false,
        name: "IIT MADRAS",
      },
      {
        select: false,
        name: "IIT PATNA",
      },
      {
        select: false,
        name: "IIT DHOLAKPUR",
      },
    ],
  },
];

export const BookAdoptionFormData2nd = [
  {
    label: "Adoption Month",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      { id: 1, name: "January", days: 31 },
      { id: 2, name: "February", days: 28 }, // You may need to adjust for leap years
      { id: 3, name: "March", days: 31 },
      { id: 4, name: "April", days: 30 },
      { id: 5, name: "May", days: 31 },
      { id: 6, name: "June", days: 30 },
      { id: 7, name: "July", days: 31 },
      { id: 8, name: "August", days: 31 },
      { id: 9, name: "September", days: 30 },
      { id: 10, name: "October", days: 31 },
      { id: 11, name: "November", days: 30 },
      { id: 12, name: "December", days: 31 },
    ],
  },
  {
    label: "Adoption Year",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: generateYearOptions(),
  },
];

export const ActionCItyFormData = [
  {
    label: "State",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    selectvalue: "state",
    options: [
      { id: 1, select: false, name: "Andhra Pradesh", gdpPerCapita: 1500 },
      { id: 2, select: false, name: "Arunachal Pradesh", gdpPerCapita: 1200 },
      { id: 3, select: false, name: "Assam", gdpPerCapita: 1700 },
      { id: 4, select: false, name: "Bihar", gdpPerCapita: 1000 },
      { id: 5, select: false, name: "Chhattisgarh", gdpPerCapita: 1400 },
      { id: 6, select: false, name: "Goa", gdpPerCapita: 5000 },
      { id: 7, select: false, name: "Gujarat", gdpPerCapita: 2500 },
      { id: 8, select: false, name: "Haryana", gdpPerCapita: 3000 },
      { id: 9, select: false, name: "Himachal Pradesh", gdpPerCapita: 2000 },
      { id: 10, select: false, name: "Jharkhand", gdpPerCapita: 1300 },
      { id: 11, select: false, name: "Karnataka", gdpPerCapita: 2200 },
      { id: 12, select: false, name: "Kerala", gdpPerCapita: 4000 },
      { id: 13, select: false, name: "Madhya Pradesh", gdpPerCapita: 1200 },
      { id: 14, select: false, name: "Maharashtra", gdpPerCapita: 3000 },
      { id: 15, select: false, name: "Manipur", gdpPerCapita: 1100 },
      { id: 16, select: false, name: "Meghalaya", gdpPerCapita: 1400 },
      { id: 17, select: false, name: "Mizoram", gdpPerCapita: 1300 },
      { id: 18, select: false, name: "Nagaland", gdpPerCapita: 1200 },
      { id: 19, select: false, name: "Odisha", gdpPerCapita: 1600 },
      { id: 20, select: false, name: "Punjab", gdpPerCapita: 2800 },
      { id: 21, select: false, name: "Rajasthan", gdpPerCapita: 1500 },
      { id: 22, select: false, name: "Sikkim", gdpPerCapita: 3000 },
      { id: 23, select: false, name: "Tamil Nadu", gdpPerCapita: 2500 },
      { id: 24, select: false, name: "Telangana", gdpPerCapita: 2000 },
      { id: 25, select: false, name: "Tripura", gdpPerCapita: 1100 },
      { id: 26, select: false, name: "Uttar Pradesh", gdpPerCapita: 1200 },
      { id: 27, select: false, name: "Uttarakhand", gdpPerCapita: 1800 },
      { id: 28, select: false, name: "West Bengal", gdpPerCapita: 1900 },
      {
        id: 29,
        select: false,
        name: "Andaman and Nicobar Islands",
        gdpPerCapita: 5000,
      },
      { id: 30, select: false, name: "Chandigarh", gdpPerCapita: 4000 },
      {
        id: 31,
        select: false,
        name: "Dadra and Nagar Haveli and Daman and Diu",
        gdpPerCapita: 3500,
      },
      { id: 32, select: false, name: "Lakshadweep", gdpPerCapita: 6000 },
      { id: 33, select: false, name: "Delhi", gdpPerCapita: 4500 },
      { id: 34, select: false, name: "Puducherry", gdpPerCapita: 3200 },
    ],
  },
  {
    label: "City Name",
    type: "input",
    placeholder: "Add city..",
    name: "actioncityname",
  },
];

export const ActionLevelFormData = [
  {
    label: "Level 1",
    type: "checkbox",
    name: "book_level_1",
  },
  {
    label: "Level 2",
    type: "checkbox",
    name: "book_level_2",
  },
  {
    label: "Minor",
    type: "checkbox",
    name: "book_minor",
  },
  {
    label: "Level 3",
    type: "checkbox",
    name: "book_level_3",
  },
  {
    label: "Level 4",
    type: "checkbox",
    name: "book_level_4",
  },
  {
    label: "Major",
    type: "checkbox",
    name: "book_major",
  },
];

export const addBookOptions = [
  {
    label: "Ebook",
    type: "checkbox",
    name: "isEbook",
  },
  {
    label: "Print Book",
    type: "checkbox",
    name: "isPrintBook",
  },
  {
    label: "MT",
    type: "checkbox",
    name: "isMt",
  },
  {
    label: "CUI",
    type: "checkbox",
    name: "isCui",
  },
  {
    label: "Bundal",
    type: "checkbox",
    name: "isBundle",
  },
  {
    label: "CNOW",
    type: "checkbox",
    name: "isCnow",
  },
  {
    label: "WA",
    type: "checkbox",
    name: "isWa",
  },
];

export const ActionLevelFormData2 = [
  {
    label: "Code",
    type: "input",
    placeholder: "Add code..",
    name: "actiondepartment",
  },
  {
    label: "Description",
    type: "input",
    placeholder: "Add description..",
    name: "actiondescription",
  },
];
export const ActionDepartmentFormData = [
  {
    label: "Department Name",
    type: "input",
    placeholder: "Add department..",
    name: "actiondepartment",
  },
];

export const ActionContactFormData = [
  {
    label: "Select Institute/University",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    selectvalue: "name",
    options: [
      { id: 1, select: false, name: "IIT PATNA", state: "BIHAR" },
      { id: 2, select: false, name: "NIT Warangal", state: "TELANGANA" },
      { id: 3, select: false, name: "Delhi University", state: "DELHI" },
      { id: 4, select: false, name: "IISC Bangalore", state: "KARNATAKA" },
      { id: 5, select: false, name: "JNU Delhi", state: "DELHI" },
      { id: 6, select: false, name: "BITS Pilani", state: "RAJASTHAN" },
      { id: 7, select: false, name: "Anna University", state: "TAMIL NADU" },
      { id: 8, select: false, name: "IIM Ahmedabad", state: "GUJARAT" },
      { id: 9, select: false, name: "AMU Aligarh", state: "UTTAR PRADESH" },
      { id: 10, select: false, name: "IIT Kharagpur", state: "WEST BENGAL" },
    ],
  },
  {
    label: "Select Department",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      { id: 1, select: false, name: "Computer Science", state: "BIHAR" },
      {
        id: 2,
        select: false,
        name: "Mechanical Engineering",
        state: "TELANGANA",
      },
      { id: 3, select: false, name: "History", state: "DELHI" },
      { id: 4, select: false, name: "Biotechnology", state: "KARNATAKA" },
      { id: 5, select: false, name: "Political Science", state: "DELHI" },
      {
        id: 6,
        select: false,
        name: "Electrical Engineering",
        state: "RAJASTHAN",
      },
      { id: 7, select: false, name: "Civil Engineering", state: "TAMIL NADU" },
      { id: 8, select: false, name: "Management", state: "GUJARAT" },
      { id: 9, select: false, name: "Physics", state: "UTTAR PRADESH" },
      {
        id: 10,
        select: false,
        name: "Aerospace Engineering",
        state: "WEST BENGAL",
      },
    ],
  },
  {
    label: "Contact Type",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      { id: 1, select: false, name: "Professor" },
      {
        id: 2,
        select: false,
        name: "Principal",
      },
      { id: 3, select: false, name: "Librarial" },
      { id: 4, select: false, name: "Director" },
    ],
  },
  {
    label: "Salutation",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    options: [
      { id: 1, select: false, name: "Mr." },
      {
        id: 2,
        select: false,
        name: "Ms.",
      },
      { id: 3, select: false, name: "Mrs." },
      { id: 4, select: false, name: "Prof." },
      { id: 4, select: false, name: "Dr." },
    ],
  },
  {
    label: "First Name",
    type: "input",
    placeholder: "Add firstname..",
    name: "firstname",
  },
  {
    label: "Last Name",
    type: "input",
    placeholder: "Add lastname..",
    name: "lastname",
  },
];

export const ActionContactFormData2nd = [
  {
    label: "Address Line 1",
    type: "input",
    placeholder: "Add address..",
    name: "addressline1",
  },
  {
    label: "Address Line 2",
    type: "input",
    placeholder: "Add address..",
    name: "addressline2",
  },
  {
    label: "State",
    type: "select",
    placeholder: "Select From the list",
    name: "selectstatus",
    selectvalue: "state",
    options: [
      { id: 1, select: false, name: "Andhra Pradesh", gdpPerCapita: 1500 },
      { id: 2, select: false, name: "Arunachal Pradesh", gdpPerCapita: 1200 },
      { id: 3, select: false, name: "Assam", gdpPerCapita: 1700 },
      { id: 4, select: false, name: "Bihar", gdpPerCapita: 1000 },
      { id: 5, select: false, name: "Chhattisgarh", gdpPerCapita: 1400 },
      { id: 6, select: false, name: "Goa", gdpPerCapita: 5000 },
      { id: 7, select: false, name: "Gujarat", gdpPerCapita: 2500 },
      { id: 8, select: false, name: "Haryana", gdpPerCapita: 3000 },
      { id: 9, select: false, name: "Himachal Pradesh", gdpPerCapita: 2000 },
      { id: 10, select: false, name: "Jharkhand", gdpPerCapita: 1300 },
      { id: 11, select: false, name: "Karnataka", gdpPerCapita: 2200 },
      { id: 12, select: false, name: "Kerala", gdpPerCapita: 4000 },
      { id: 13, select: false, name: "Madhya Pradesh", gdpPerCapita: 1200 },
      { id: 14, select: false, name: "Maharashtra", gdpPerCapita: 3000 },
      { id: 15, select: false, name: "Manipur", gdpPerCapita: 1100 },
      { id: 16, select: false, name: "Meghalaya", gdpPerCapita: 1400 },
      { id: 17, select: false, name: "Mizoram", gdpPerCapita: 1300 },
      { id: 18, select: false, name: "Nagaland", gdpPerCapita: 1200 },
      { id: 19, select: false, name: "Odisha", gdpPerCapita: 1600 },
      { id: 20, select: false, name: "Punjab", gdpPerCapita: 2800 },
      { id: 21, select: false, name: "Rajasthan", gdpPerCapita: 1500 },
      { id: 22, select: false, name: "Sikkim", gdpPerCapita: 3000 },
      { id: 23, select: false, name: "Tamil Nadu", gdpPerCapita: 2500 },
      { id: 24, select: false, name: "Telangana", gdpPerCapita: 2000 },
      { id: 25, select: false, name: "Tripura", gdpPerCapita: 1100 },
      { id: 26, select: false, name: "Uttar Pradesh", gdpPerCapita: 1200 },
      { id: 27, select: false, name: "Uttarakhand", gdpPerCapita: 1800 },
      { id: 28, select: false, name: "West Bengal", gdpPerCapita: 1900 },
      {
        id: 29,
        select: false,
        name: "Andaman and Nicobar Islands",
        gdpPerCapita: 5000,
      },
      { id: 30, select: false, name: "Chandigarh", gdpPerCapita: 4000 },
      {
        id: 31,
        select: false,
        name: "Dadra and Nagar Haveli and Daman and Diu",
        gdpPerCapita: 3500,
      },
      { id: 32, select: false, name: "Lakshadweep", gdpPerCapita: 6000 },
      { id: 33, select: false, name: "Delhi", gdpPerCapita: 4500 },
      { id: 34, select: false, name: "Puducherry", gdpPerCapita: 3200 },
    ],
  },
  {
    label: "City",
    type: "input",
    placeholder: "Add city..",
    name: "city",
  },
  {
    label: "Pincode",
    type: "input",
    placeholder: "Add pincode..",
    name: "pincode",
  },
  {
    label: "Email Address",
    type: "input",
    placeholder: "Add email address..",
    name: "emailaddress",
  },
  {
    label: "Mobile",
    type: "input",
    placeholder: "Add mobile..",
    name: "mobile",
  },
  {
    label: "LandLine",
    type: "input",
    placeholder: "Add landline..",
    name: "landline",
  },
];

export const CourstComponentFormData = [
  {
    label: "Course Name",
    type: "input",
    placeholder: "Add course name..",
    name: "coursename",
  },
];

export const AddBookFormData = [
  {
    label: "ISBN Number",
    type: "input",
    // placeholder: "Add course name..",
    name: "isbn",
  },
  {
    label: "Author",
    type: "input",
    // placeholder: "Add course name..",
    name: "author",
  },
  {
    label: "Book Title",
    type: "input",
    // placeholder: "Add course name..",
    name: "title",
  },
  {
    label: "Edition",
    type: "input",
    // placeholder: "Add course name..",
    name: "edition",
  },
  {
    label: "Price ₹",
    type: "number",
    // placeholder: "Add course name..",
    name: "price",
  },
  {
    label: "UMC ₹",
    type: "number",
    // placeholder: "Add course name..",
    name: "umc",
  },
  {
    label: "Net Price",
    type: "number",
    // placeholder: "Add course name..",
    name: "netprice",
  },
  {
    label: "Date Of Publishing",
    type: "date",
    // placeholder: "Add course name..",
    name: "pubDate",
  },
  {
    label: "Book Category",
    type: "input",
    // placeholder: "Add course name..",
    name: "bookCategory",
  },
  {
    label: "Major",
    type: "autocomplete",
    labelKey: 'code',
    valueKey: 'id',
    getDataFunction: getAutoSuggestDataForAddBook,
    accessDataKey: 'object',
    // placeholder: "Add course name..",
    name: "major",
  },
  {
    label: "Minor",
    type: "autocomplete",
    labelKey: 'code',
    valueKey: 'id',
    getDataFunction: getAutoSuggestDataForAddBook,
    accessDataKey: 'object',
    // placeholder: "Add course name..",
    name: "minor",
  },
  {
    label: "Level 1",
    type: "autocomplete",
    labelKey: 'code',
    valueKey: 'id',
    getDataFunction: getAutoSuggestDataForAddBook,
    accessDataKey: 'object',
    // placeholder: "Add course name..",
    name: "level1",
  },
  {
    label: "Level 2",
    type: "autocomplete",
    labelKey: 'code',
    valueKey: 'id',
    getDataFunction: getAutoSuggestDataForAddBook,
    accessDataKey: 'object',
    // placeholder: "Add course name..",
    name: "level2",
  },
  {
    label: "Level 3",
    type: "autocomplete",
    labelKey: 'code',
    valueKey: 'id',
    getDataFunction: getAutoSuggestDataForAddBook,
    accessDataKey: 'object',
    // placeholder: "Add course name..",
    name: "level3",
  },
  {
    label: "Level 4",
    type: "autocomplete",
    labelKey: 'code',
    valueKey: 'id',
    getDataFunction: getAutoSuggestDataForAddBook,
    accessDataKey: 'object',
    // placeholder: "Add course name..",
    name: "level4",
  },

]


export const RequestMultipalBooksFormData = [
  {
    label: "Select File To Upload",
    type: "upload",
    // placeholder: "Add course name..",
    name: "uploadbooksdata",
  },
  {
    label: "Ship To",
    type: "input",
    // placeholder: "Add course name..",
    name: "shipto",
  },
  {
    label: "Contact Number",
    type: "phone",
    // placeholder: "Add course name..",
    name: "contactnumber",
  },
  {
    label: "Address Line 1",
    type: "input",
    // placeholder: "Add course name..",
    name: "address1",
  },
  {
    label: "Address Line 2",
    type: "input",
    // placeholder: "Add course name..",
    name: "address2",
  },
  {
    label: "City",
    type: "input",
    // placeholder: "Add course name..",
    name: "city",
  },
  {
    label: "State",
    type: "select",
    // placeholder: "Add course name..",
    name: "state",
  },
  {
    label: "Pin",
    type: "input",
    // placeholder: "Add course name..",
    name: "pin",
  },
]
