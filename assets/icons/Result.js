import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Result = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="31"
    fill="none"
    viewBox="0 0 32 31"
  >
    <g
      stroke="#B7FFEE"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      filter="url(#filter0_d_11_852)"
    >
      <path d="M11 7h10M12 24h8M16 20v4M21 7v8a5 5 0 1 1-10 0V7"></path>
      <path d="M9 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4M23 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4"></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Result;