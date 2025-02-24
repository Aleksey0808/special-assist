import React from "react";
import { SvgCss } from 'react-native-svg/css';

const History = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="none"
    viewBox="0 0 32 32"
  >
    <g
      stroke="#B7FFEE"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      filter="url(#filter0_d_6_50)"
    >
      <path d="M16 12v4l3 3M12.56 7.69a9 9 0 0 0-2.92 1.95M7.69 12.56A9 9 0 0 0 7 16M7.69 19.44a9 9 0 0 0 1.95 2.92M12.56 24.31A9 9 0 0 0 16 25M19.44 24.31a9 9 0 0 0 2.92-1.95M24.31 19.44A9 9 0 0 0 25 16M24.31 12.56a9 9 0 0 0-1.95-2.92M19.44 7.69A9 9 0 0 0 16 7"></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default History;