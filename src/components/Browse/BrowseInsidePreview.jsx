import React, { Fragment } from "react";
import { useLocation, useParams } from "react-router-dom";

import DashboardCard04 from "../../partials/dashboard/DashboardCard04";
import DashboardCard09 from "../../partials/dashboard/DashboardCard09";

const BrowseInsidePreview = () => {
  const prams = useParams();
  const location = useLocation();
  const metrics = {
    totalEmailsSent: 100000,
    openRate: 75,
    clickRate: 50,
    bounceRate: 2,
    deliveryRate: 98,
    unsubscribeRate: 0.5,
  };

  const trends = [
    { date: "2024-12-01", opens: 2000, clicks: 1000, bounces: 50 },
    { date: "2024-12-02", opens: 2500, clicks: 1200, bounces: 60 },
    { date: "2024-12-03", opens: 3000, clicks: 1500, bounces: 80 },
  ];

  const campaigns = [
    {
      name: "Campaign A",
      emailsSent: 50000,
      openRate: 72,
      clickRate: 48,
      bounceRate: 1.5,
      status: "Delivered",
    },
    {
      name: "Campaign B",
      emailsSent: 30000,
      openRate: 80,
      clickRate: 45,
      bounceRate: 2,
      status: "Delivered",
    },
    {
      name: "Campaign C",
      emailsSent: 20000,
      openRate: 65,
      clickRate: 40,
      bounceRate: 3.5,
      status: "Failed",
    },
  ];

  return (
    <Fragment>
      {" "}
      <div>
        <h1 className="text-2xl md:text-3xl text-[#000000] dark:text-slate-100 font-bold mb-[1.25rem]">
          {location?.state?.data?.templateName}
        </h1>

      

        <div className="bg-gray-100 min-h-screen py-2">
          {/* Header */}
          <div className="flex justify-end items-center mb-8">
            <div className="flex space-x-4">
              <button className="bg-blue-500 text-white px-4 py-2 rounded">
                Today
              </button>
              <button className="bg-gray-300 hover:bg-blue-500 hover:text-white text-gray-700 px-4 py-2 rounded">
                Last 7 Days
              </button>
              <button className="bg-gray-300 hover:bg-blue-500 hover:text-white text-gray-700 px-4 py-2 rounded">
                Last 30 Days
              </button>
            </div>
          </div>

          {/* Main Dashboard Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column - Key Metrics */}
            <div className="grid grid-cols-1 gap-8">
              {/* Metric Cards */}
              {Object.entries(metrics).map(([key, value]) => (
                <div key={key} className="bg-white p-6 rounded-lg shadow-lg">
                  <h2 className="text-lg font-medium text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, " $1")}
                  </h2>
                  <p className="text-3xl font-semibold text-gray-800 mt-2">
                    {value}%
                  </p>
                </div>
              ))}
            </div>

            {/* Right Column - Visualizations */}
            <div className="grid grid-cols-1 gap-8">
              {/* Line Chart Placeholder */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-medium text-gray-700">
                  Trends Over Time
                </h3>
                <div className="bg-gray-300 h-40 mt-4">  </div>{" "}
                {/* Placeholder for line chart */}
              </div>

              {/* Pie Chart Placeholder */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-medium text-gray-700">
                  Device Type Breakdown
                </h3>
                <div className="bg-gray-300 h-40 mt-4"></div>{" "}
                {/* Placeholder for pie chart */}
              </div>

              {/* Pie Chart Placeholder */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-medium text-gray-700">
                  Email Client Usage
                </h3>
                <div className="bg-gray-300 h-40 mt-4"></div>{" "}
                {/* Placeholder for pie chart */}
              </div>
            </div>
          </div>

          {/* Campaign Table */}
          <div className="bg-white p-6 rounded-lg shadow-lg mt-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              Campaign Data
            </h2>
            <table className="min-w-full table-auto">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left">Campaign Name</th>
                  <th className="px-6 py-3 text-left">Emails Sent</th>
                  <th className="px-6 py-3 text-left">Open Rate</th>
                  <th className="px-6 py-3 text-left">Click Rate</th>
                  <th className="px-6 py-3 text-left">Bounce Rate</th>
                  <th className="px-6 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign) => (
                  <tr key={campaign.name} className="border-b">
                    <td className="px-6 py-4">{campaign.name}</td>
                    <td className="px-6 py-4">{campaign.emailsSent}</td>
                    <td className="px-6 py-4">{campaign.openRate}%</td>
                    <td className="px-6 py-4">{campaign.clickRate}%</td>
                    <td className="px-6 py-4">{campaign.bounceRate}%</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-white ${
                          campaign.status === "Delivered"
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      >
                        {campaign.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default BrowseInsidePreview;
