import React, { Fragment, useEffect, useState } from "react";
import styles from "./PrintDetails.module.css";
import moment from "moment";

const PrintDetails = ({ viewreport, printData = {}, Type = 1 }) => {
  const tableStyle = {
    borderCollapse: "collapse",
    width: "100%",
    marginTop: "24px",
  };

  const cellStyle = {
    padding: "8px",
    textAlign: "left",
    border: "1px solid #ddd",
  };

  const thStyle = {
    backgroundColor: "#f2f2f2",
  };

  const details = [
    [
      "Header1",
      "Header2",
      "Header3",
      "Header4",
      "Header5",
      "Header6",
      "Header7",
    ],
    [
      "Row1Data1",
      "Row1Data2",
      "Row1Data3",
      "Row1Data4",
      "Row1Data5",
      "Row1Data6",
      "Row1Data7",
    ],
    [
      "Row2Data1",
      "Row2Data2",
      "Row2Data3",
      "Row2Data4",
      "Row2Data5",
      "Row2Data6",
      "Row2Data7",
    ],
    // Add more rows as needed
  ];
  const hideColumns = (index) => {
    return index !== 5; // Hide 1st (index 0) and 7th (index 6) columns
  };
  const styles2 = {
    coverContainer: {
      fontFamily: "Arial, sans-serif",
      // margin: "20px",
      // padding: "20px",
      width: "100%", // Ensure the container takes full width
      boxSizing: "border-box", // Include padding and border in width calculation
    },
    headerSection: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      width: "100%", // Ensure the header takes full width
    },
    leftColumn: {
      fontSize: "12px",
      width: "70%", // Adjust width for left content
    },
    rightColumn: {
      display: "flex",
      justifyContent: "flex-end",
      width: "30%", // Adjust width for right content
    },
    rightColumnImg: {
      height: "100px",
      width: "150px",
    },
    clear: {
      clear: "both",
    },
    content: {
      marginTop: "20px",
      paddingRight: "20px", // Add some space on the right side
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "20px",
    },
    th: {
      padding: "8px",
      textAlign: "left",
      backgroundColor: "#f2f2f2",
    },
    td: {
      padding: "8px",
      textAlign: "left",
    },
    signature: {
      marginTop: "30px",
    },
    footer: {
      fontSize: "10px",
      textAlign: "center",
      marginTop: "20px",
    },
  };
  return (
    <Fragment>
      {viewreport && (
        <div
          id={`${viewreport && "printDetails"}`}
          className={`${styles.maindiv}`}
        >
          {Type === 1 ? (
            <div style={styles2.coverContainer}>
              <div className="flex justify-between w-full">
                <header
                  className={``}
                  style={
                    {
                      // alignItems: "center",
                    }
                  }
                >
                  <div
                    className={`${styles.backgroundbanner} ${styles.min_h_120imp} `}
                  >
                    {moment().format("DD/MM/YYYY, HH:mm")}
                  </div>
                </header>

                <header
                  className={`  `}
                  style={{
                    width: "50%",
                    display: "flex",
                    // alignItems: "center",
                  }}
                >
                  <div className={`text-[12px]`}>Print Details</div>
                </header>
              </div>
              <br />
              <div className={`${styles.textContent} ${styles.pb_10}`}>
                {printData?.ParentData?.shipTo}
              </div>

              <div className={`${styles.textContent} ${styles.pb_10}`}>
                {printData?.ParentData?.address1}
              </div>

              <div className={`${styles.textContent} ${styles.pb_10}`}>
                {printData?.ParentData?.address2}
              </div>

              <div className={`${styles.textContent} ${styles.pb_10}`}>
                {printData?.ParentData?.address2}
              </div>

              <div className={`${styles.textContent} ${styles.pb_10}`}>
                {printData?.ParentData?.city}
              </div>

              <div className={`${styles.textContent} ${styles.pb_10}`}>
                {printData?.ParentData?.state}
              </div>

              <div className={`${styles.textContent} ${styles.pb_10}`}>-</div>

              <div className={`${styles.textContent} ${styles.pb_10}`}>
                {printData?.ParentData?.pincode}
              </div>

              <div className={styles.textContent}>
                {printData?.ParentData?.city} -{" "}
                {printData?.ParentData?.contactNumber}
              </div>
              <div className={styles.textContent}>
                CONTACT - {printData?.ParentData?.contactNumber}
              </div>
              <div className={styles.textContent}>
                REFERENCE NUMBER - {printData?.ParentData?.refNumber}
              </div>
              <br />
              <table
                style={{
                  width: "100%",
                  border: "1px solid black",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr>
                    {printData?.inSideHeader.map((header, index) =>
                      hideColumns(index) ? (
                        <th
                          key={index}
                          style={{
                            border: "1px solid black",
                            padding: "8px",
                            margin: "8px",
                            textAlign: "left",
                            maxWidth: "150px",
                            wordWrap: "break-word",
                          }}
                        >
                          {header?.title}
                        </th>
                      ) : null
                    )}
                  </tr>
                </thead>
                <tbody>
                  {printData?.InsideData?.map((row, rowIndex) => (
                    <React.Fragment key={rowIndex}>
                      <tr>
                        {printData?.inSideHeader.map((column, colIndex) =>
                          hideColumns(colIndex) ? (
                            <td
                              key={colIndex}
                              style={{
                                border: "1px solid black",
                                padding: "8px",
                                maxWidth: "150px",
                                wordWrap: "break-word",
                              }}
                            >
                              {row[column?.key]}
                            </td>
                          ) : null
                        )}
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={styles2.coverContainer}>
              {/* Header Section */}
              <div className="flex justify-between w-full">
                <header
                  className={``}
                  style={
                    {
                      // alignItems: "center",
                    }
                  }
                >
                  <div
                    className={`${styles.backgroundbanner} ${styles.min_h_120imp} `}
                  >
                    {moment().format("DD/MM/YYYY, HH:mm")}
                  </div>
                </header>

                <header
                  className={`  `}
                  style={{
                    width: "50%",
                    display: "flex",
                    // alignItems: "center",
                  }}
                >
                  <div className={`text-[12px]`}>Print Details</div>
                </header>
              </div>
              <div style={styles2.headerSection}>
                <div style={styles2.leftColumn}>
                  <b>Cengage Learning India Pvt Ltd.</b>
                  <br />
                  Registered Office
                  <br />
                  418, F.I.E. Patparganj
                  <br />
                  Delhi - 110092 India
                  <br />
                  Tel (91) 1143641111 | Fax (91) 43641100
                  <br />
                  <a
                    href="https://www.cengage.co.in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.cengage.co.in
                  </a>
                </div>
                <div style={styles2.rightColumn}>
                  <img
                    src="https://previews.us-east-1.widencdn.net/preview/21249806/assets/asset-view/38af3178-76e0-46d0-8790-aa7fe091615b/thumbnail/eyJ3IjoyMDQ4LCJoIjoyMDQ4LCJzY29wZSI6ImFwcCJ9?sig.ver=1&sig.keyId=us-east-1.20240821&sig.expires=1733824800&sig=GXLYd9YVOIvis3gX0M6OtRQiGJrlL4l44P1OP1JyGL0"
                    alt="Cengage Logo"
                    style={styles2.rightColumnImg}
                  />
                </div>
              </div>
              <div style={styles2.clear}></div>

              {/* Content Section */}
              <div style={styles2.content}>
                <p className={styles2.pb_10}>
                  Dear <b>{printData?.ParentData?.shipTo}</b>,
                </p>
                <p className={styles2.pb_10}>
                  Greetings from Cengage Learning India!
                </p>
                <p className={styles2.pb_10}>
                  We are dispatching the following titles based on the request
                  submitted by our colleague,{" "}
                  <span>{printData?.ParentData?.salesRep}</span>
                </p>

                {/* Table of items being shipped */}
                <table
                  style={{
                    width: "100%",
                    border: "1px solid black",
                    borderCollapse: "collapse",
                    marginTop: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <thead>
                    <tr>
                      {printData?.inSideHeader.map((header, index) =>
                        hideColumns(index) ? (
                          <th
                            key={index}
                            style={{
                              border: "1px solid black",
                              padding: "8px",
                              margin: "8px",
                              textAlign: "left",
                              maxWidth: "150px",
                              wordWrap: "break-word",
                            }}
                          >
                            {header?.title}
                          </th>
                        ) : null
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {printData?.InsideData?.map((row, rowIndex) => (
                      <React.Fragment key={rowIndex}>
                        <tr>
                          {printData?.inSideHeader.map((column, colIndex) =>
                            hideColumns(colIndex) ? (
                              <td
                                key={colIndex}
                                style={{
                                  border: "1px solid black",
                                  padding: "8px",
                                  maxWidth: "150px",
                                  wordWrap: "break-word",
                                }}
                              >
                                {row[column?.key]}
                              </td>
                            ) : null
                          )}
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>

                <p>
                  <b>Please acknowledge the receipt of these books.</b>
                </p>

                <div style={styles2.signature}>
                  <p>Yours sincerely,</p>
                  <p>Shagun Maithani</p>
                  <p>
                    Email:{" "}
                    <a href="mailto:shagun.maithani@cengage.com">
                      shagun.maithani@cengage.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Footer Section */}
              {/* <div style={styles2.footer}>
                <p>&copy; 2024 Cengage Learning India Pvt Ltd.</p>
              </div> */}
            </div>
          )}
        </div>
      )}
    </Fragment>
  );
};

export default PrintDetails;
