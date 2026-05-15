import { useEffect, useState } from "react";
import axios from "axios";

async function getData(url, params, method) {
  if (method === "post") {
    try {
      const response = await axios.post(url, params, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  } else {
    try {
      const response = await axios.get(url, {
        headers: { "Content-Type": "application/json" },
        params,
      });
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  }
}

const useSearch = (
  initalUrl = "",
  initalParams = {
    pageNo: 0,
    rowSize: 12,
    searchText: "",
  },
  method = "post",
  firstload = true
) => {
  const [data, setData] = useState([]); // for storing the main data which will return from the api
  const [metaData, setMetaData] = useState({}); // For storing the additional data which like pageInfo
  const [params, setParams] = useState(initalParams); // for storing the params which will be sended while the api calll
  const [url, setUrl] = useState(initalUrl); // for storing the api which will called during the request
  const [loading, setLoading] = useState(true); // for tracking the status of the api either its in pending or completed or rejected
  const [Firstload, setfirstload] = useState(firstload); //for storing either we want to load the api in first mount or not

  // Effect will render whenever  whenever `params` or `url` changes
  useEffect(() => {
    if (!Firstload) {
      setfirstload(true);
      return;
    }
    setLoading(true);
    if (url) {
      const timer = setTimeout(() => {
        setLoading(true);
        getData(url, params, method)
          .then((res) => {
            setData(res?.object);
            setMetaData(res?.metadata);
            setLoading(false);
          })
          .catch((err) => {
            console.error(err);
            setLoading(false);
          });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [params, url]);

  return [
    data, // returning final data
    setParams, // returning setParams 
    setUrl,   // returning SetParam
    params,  // returning Params
    metaData,  // returning metaData
    loading,  // returning loading
    setLoading,  // returning setLoading
    setData,   // returning setData
  ]; 
};

export default useSearch;
