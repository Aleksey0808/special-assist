import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Smile = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
    fill="none"
    viewBox="0 0 40 40"
  >
    <g filter="url(#filter0_d_4_29)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        d="M20 33c7.18 0 13-5.82 13-13S27.18 7 20 7 7 12.82 7 20s5.82 13 13 13"
      ></path>
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        d="M15 22s1.875 3 5 3 5-3 5-3"
      ></path>
      <g filter="url(#filter1_d_4_29)">
        <path
          stroke="#B7FFEE"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          d="M16.1 16.1h.014"
        ></path>
      </g>
      <g filter="url(#filter2_d_4_29)">
        <path
          stroke="#B7FFEE"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          d="M23.9 16.1h.014"
        ></path>
      </g>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Smile;