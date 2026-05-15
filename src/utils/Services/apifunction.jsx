import axios from "axios";
import {
  ACTIONADDLEVEL,
  ADDACTIONCOURSE,
  ADDDEPARTMENT,
  ADD_BOOK,
  GETBROWSEDATE,
  GET_ALL_STATE,
  GET_AUTOSUGGESTDATA_FOR_ADDBOOK,
  LOGIN,
  GET_DIST_1,
  GET_DIST_2,
  GETALLREGION,
  GETSTATEBYSTATE,
  GETSEARCH,
  ADDDISTRIBTOR,
  GETALLSTATE,
  ADDCITY,
  GETUNIVERSITYCATEGORY,
  GETUNIVERSITYTYPE,
  GETDEPARTMENT,
  ADDUNIVERSITY,
  ADDINSTITUTE,
  GETDEAPARTMENT,
  ADDCONTACT,
  DELETEENTRYOFTYPELEVEL,
  TOOGLEBOOKPRINTSTATUS,
  ADDESAMPLE,
  GETBOOKSEARCH,
  EDITBOOK,
  GETUSERADDRESS,
  GETDOWNLOADPDF,
} from "./apiroutes";

const baseUrl = import.meta.env.VITE_BASE_URL;

export const Base_Url = baseUrl;
axios.defaults.baseURL = baseUrl;

export const loginService = async (data) => {
  try {
    const response = await axios.post(LOGIN, data, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const getAllStateData = async () => {
  try {
    const response = await axios.get(GET_ALL_STATE, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    console.error(err);
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const AddDepartment = async (data) => {
  try {
    const response = await axios.post(ADDDEPARTMENT, data, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const AddActionCourse = async (data) => {
  try {
    const response = await axios.post(ADDACTIONCOURSE, data, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const ActionAddLevel = async (data) => {
  try {
    const response = await axios.post(ACTIONADDLEVEL, data, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const getBrowseDepartmentDateApi = async (data) => {
  try {
    const response = await axios.get(GETBROWSEDATE, data, {
      headers: { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const getAutoSuggestDataForAddBook = async (data) => {
  try {
    const response = await axios.post(GET_AUTOSUGGESTDATA_FOR_ADDBOOK, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const addBook = async (data) => {
  try {
    const response = await axios.post(ADD_BOOK, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const GETDISTAPI = async () => {
  try {
    const response = await axios.get(GET_DIST_1, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const GETDIST2API = async () => {
  try {
    const response = await axios.get(GET_DIST_2, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const EditLevelsApi = async (url, data) => {
  try {
    const response = await axios.put(url, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const GETALLREGIONAPI = async () => {
  try {
    const response = await axios.get(GETALLREGION, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const GETSTATEBYSTATEAPI = async (data) => {
  try {
    const response = await axios.get(`${GETSTATEBYSTATE}${data}`, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const GETSEARCHAPI = async (data) => {
  try {
    const response = await axios.post(`${GETSEARCH}`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const ADDDISTRIBTORAPI = async (data) => {
  try {
    const response = await axios.post(`${ADDDISTRIBTOR}`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const GETALLSTATEAPI = async () => {
  try {
    const response = await axios.get(`${GETALLSTATE}`, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const ADDCITYAPI = async (data) => {
  try {
    const response = await axios.post(`${ADDCITY}`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const GETUNIVERSITYCATEGORYAPI = async (data) => {
  try {
    const response = await axios.get(`${GETUNIVERSITYCATEGORY}${data}`, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const GETUNIVERSITYTYPEAPI = async (data) => {
  try {
    const response = await axios.get(`${GETUNIVERSITYTYPE}${data}`, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const GETDEPARTMENTAPI = async (data) => {
  try {
    const response = await axios.get(`${GETDEPARTMENT}?pageNo=0&rowSize=5000`, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const ADDUNIVERSITYAPI = async (data) => {
  try {
    const response = await axios.post(`${ADDUNIVERSITY}`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const ADDINSTITUTEAPI = async (data) => {
  try {
    const response = await axios.post(`${ADDINSTITUTE}`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const GETDEAPARTMENTAPI = async (data) => {
  try {
    const response = await axios.get(`${GETDEAPARTMENT}${data}`, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const ADDCONTACTAPI = async (data) => {
  try {
    const response = await axios.post(`${ADDCONTACT}`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const DELETEENTRYOFTYPELEVELAPI = async (params) => {
  try {
    const response = await axios.delete(`${DELETEENTRYOFTYPELEVEL}`, {
      headers: { "Content-Type": "application/json" },
      params: params,
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const ADDESAMPLEAPI = async (data) => {
  try {
    const response = await axios.post(`${ADDESAMPLE}`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
export const GETBOOKSEARCHAPI = async (data) => {
  try {
    const response = await axios.get(`${GETBOOKSEARCH}${data}`, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const TOOGLEBOOKPRINTSTATUSAPI = async (params) => {
  try {
    const response = await axios.get(`${TOOGLEBOOKPRINTSTATUS}`, {
      headers: { "Content-Type": "application/json" },
      params: params,
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const EDITBOOKAPI = async (data) => {
  try {
    const response = await axios.put(EDITBOOK, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
//
export const GETDATA = async (url, params, header) => {
  try {
    const response = await axios.get(url, {
      headers: header || { "Content-Type": "application/json" },
      params: params,
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    console.error(err);
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const POSTDATA = async (url, data, header) => {
  try {
    const response = await axios.post(url, data, {
      headers: header || { "Content-Type": "application/json" },
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const DELETEDATA = async (url, params, header) => {
  try {
    const response = await axios.delete(`${url}`, {
      headers: header || { "Content-Type": "application/json" },
      params: params,
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const UPDATEDATA = async (url, data, header) => {
  try {
    const response = await axios.put(url, data, {
      headers: header || { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

export const GETDOWNLOADPDFAPI = async () => {
  try {
    const response = await axios.get(GETDOWNLOADPDF, { responseType: "blob" });
    if (response.status === 200) {
      const fileUrl = window.URL.createObjectURL(new Blob([response.data]));
      return { fileUrl };
    } else return response.data;
  } catch (err) {
    console.error(err);
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

//----------------------------------------------------------------------Common Api Method is Created --------------------------------------------------------------------------//

export const COMMON_API_GET_FUNCTION = async ({
  UrlPath,
  Data,
  Type = "none",
  RETURNABLE = "data",
  ISRETURNABLE = true,
  fullResult = false,
  IsFullReturn = false,
  IsBlob = false,
}) => {
  try {
    let config = {};

    if (Type === "param") {
      config.params = Data;
    } else if (Type === "body") {
      config = Data;
    }
    const config2 = {
      ...config,
      responseType: "blob", // This tells axios to handle the response as a Blob
      headers: {
        Accept:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    };
    const response = await axios.get(`${UrlPath}`, IsBlob ? config2 : config);
    if (IsFullReturn) {
      return response;
    }

    if (response.status === 200 && ISRETURNABLE) {
      return {
        res: response.data[RETURNABLE],
      };
    } else if (fullResult) {
      return response;
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

//2. -->> COMMON POST METHOD

export const COMMON_API_POST_FUNCTION = async ({
  UrlPath,
  Data,
  Type = "none",
  ContentType = "application/json",
  IsFullReturn = false,
  IsBlob = false,
}) => {
  let config = {};
  if (Type === "params" || Type === "param") {
    config.params = Data;
  } else if (Type === "body") {
    config = Data;
  } else if (Type === "multipart/form-data") {
    config = Data?.newFormData;
  }

  try {
    const response = await axios.post(`${UrlPath}`, config, {
      ...(IsBlob && {
        responseType: "blob", // Ensure blob response when IsBlob is true
      }),

      headers: {
        "content-Type": ContentType,
      },
    });

    if (IsFullReturn) {
      return response;
    }

    if (response.status === 200) {
      // Return raw response if it's a blob
      return IsBlob ? response.data : { res: response.data };
    } else {
      return response.data;
    }
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

//3. -->> COMMON DELETE METHOD

export const COMMON_API_DELETE_FUNCTION = async ({
  UrlPath,
  DATA,
  TYPE = "none",
  ContentType = "application/json",
}) => {
  let config = {};
  if (TYPE === "params") {
    config.params = DATA;
  } else if (TYPE === "body") {
    config = DATA;
  }

  try {
    const response = await axios.delete(`${UrlPath}`, {
      ...config,
      headers: {
        "Content-Type": ContentType,
      },
    });

    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};

//4. -->> COMMON PUT METHOD

export const COMMON_API_PUT_FUNCTION = async ({
  UrlPath,
  DATA,
  TYPE = "none",
  ContentType = "application/json",
}) => {
  let config = {};

  if (TYPE === "param") {
    config.params = DATA;
  } else if (TYPE === "body") {
    config = DATA;
  } else if (TYPE === "multipart/form-data") {
    config = DATA?.newFormData;
  }

  try {
    const response = await axios.put(`${UrlPath}`, config, {
      headers: {
        "content-Type": ContentType,
      },
    });
    if (response.status === 200) {
      return { res: response.data };
    } else return response.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    else throw err.message;
  }
};
