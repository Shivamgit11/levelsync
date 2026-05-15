import React, { useState } from 'react';

const DonutChart = () => {
  // Dummy data for the chart
  const redPercentage = 40;
  const bluePercentage = 35;
  const yellowPercentage = 25;

  // State to track the clicked segment
  const [clickedSegment, setClickedSegment] = useState(null);

  // Function to handle click on a segment
  const handleClick = (color) => {
    setClickedSegment(clickedSegment === color ? null : color); // Toggle clicked segment
  };

  // Get the scale transformation for a segment based on click
  const getSegmentStyle = (color) => {
    if (clickedSegment === color) {
      return { transform: 'scale(1.2)', transition: 'transform 0.3s ease' }; // "Pop" effect on click
    }
    return {};
  };

  // Donut chart background gradient
  const donutStyle = {
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    background: `conic-gradient(
      #FF5733 0% ${redPercentage}%,     /* Red segment */
      #33A1FF ${redPercentage}% ${redPercentage + bluePercentage}%,    /* Blue segment */
      #FFEC33 ${redPercentage + bluePercentage}% ${redPercentage + bluePercentage + yellowPercentage}%   /* Yellow segment */
    )`,
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  // Inner white circle to make the donut shape
  const innerCircleStyle = {
    position: 'absolute',
    top: '25%',
    left: '25%',
    width: '50%',
    height: '50%',
    backgroundColor: 'white',
    borderRadius: '50%',
  };

  // Centered text
  const textStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="text-center">
        <div className="relative" style={donutStyle}>
          <div className="absolute" style={innerCircleStyle}></div>
          <div className="absolute" style={textStyle}>
            {redPercentage + bluePercentage + yellowPercentage}%
          </div>
        </div>
        <h2 className="mt-4 text-xl font-semibold">Donut Chart</h2>
        <div className="flex justify-center gap-4 mt-4">
          <div
            className="w-10 h-10 rounded-full cursor-pointer hover:bg-red-600"
            style={{
              backgroundColor: '#FF5733',
              ...getSegmentStyle('red'),
            }}
            onClick={() => handleClick('red')}
          ></div>
          <div
            className="w-10 h-10 rounded-full cursor-pointer"
            style={{
              backgroundColor: '#33A1FF',
              ...getSegmentStyle('blue'),
            }}
            onClick={() => handleClick('blue')}
          ></div>
          <div
            className="w-10 h-10 rounded-full cursor-pointer"
            style={{
              backgroundColor: '#FFEC33',
              ...getSegmentStyle('yellow'),
            }}
            onClick={() => handleClick('yellow')}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default DonutChart;
