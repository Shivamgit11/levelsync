import React, { useEffect, useMemo, useState } from "react";
import FormikControl from "../../components/Common/Controls/FormControl";
import TableLayout from "../Common/TableLayout";
import { Formik, Form } from "formik";
import FormControl from "../../components/Common/Controls/FormControl";
import useSearch from "../../utils/CustomHooks/useSearch";
import Loader from "../Common/Loader";
import { GETBOOKSEARCH } from "../../utils/Services/apiroutes";
import { useNavigate } from "react-router";

const Requestbook = () => {
  const [data, setParams, setUrl, params, metaData, loading, setLoading, setData] = useSearch(GETBOOKSEARCH, null);
  const [selectedValue, setSelectedValue] = useState(null);
  const navigate = useNavigate()
  const handle = (value) => {
    setSelectedValue(value);
    navigate("/action/bookrequestform", { state: value })
  };

  const userColumns = useMemo(() => [
    {
      Header: "\u00a0", // Unicode for non-breaking space
      accessor: (value) => {
        return (
          <>
            <div onClick={() => handle(value)} >
              <input type="radio" checked={value == selectedValue} />
            </div>
          </>
        )
      },
    },
    {
      Header: "ISBN",
      accessor: (value) => {
        return (
          <>
            {
              <div
                // onClick={() => HandleContactOverviewNew(value?.id)}
                className="cursor-pointer"
              >
                <span className="fullnamedata RemoveTablePadding cursor-pointer">{`${value?.isbn}`}</span>
              </div>
            }
          </>
        );
      },
    },
    {
      Header: "Author",
      accessor: (Value) => {
        return <span className="emailLowerCase">{Value?.author}</span>;
      },
    },
    {
      Header: "Title Name",
      accessor: (value) => {
        return <>{<span>{value?.title}</span>}</>;
      },
    },
    {
      Header: "Edition",
      accessor: (value) => {
        return (
          <div>
            <p>{` ${value.edition}`}</p>
          </div>
        );
      },
    },
    {
      Header: "Available",
      accessor: (value) => {
        return (
          <div>
            <p>{` ${value.copyAvailable}`}</p>
          </div>
        );
      },
    },
  ], [selectedValue]);

  return (
    <>
      <div className="">
        <Loader loading={loading} />
        <Formik
        >
          {(formik) => {
            return (
              <div>


                <div class="flex justify-between">
                  <div>
                    <FormikControl control="SimpleHeading" title={"Request Book"} />
                  </div>
                  <div>
                    <Formik
                    >
                      {formik => {
                        return (
                          <Form onSubmit={e => { e.preventDefault(); }}>
                            <FormControl
                              control='Search'
                              placeholder='Search Keyword'
                              setSearchVal={setParams}
                              searchVal={params?.search}

                            />

                          </Form>
                        )
                      }}
                    </Formik>
                  </div>

                </div>
                <div>
                  {
                    data && data?.length > 0 && <TableLayout columns={userColumns} data={data} />
                  }

                </div>

              </div>
            );
          }}
        </Formik>
      </div>
    </>
  );
};

export default Requestbook;
