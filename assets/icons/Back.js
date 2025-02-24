import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Back = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="26"
    height="40"
    fill="none"
    viewBox="0 0 26 40"
  >
    <g filter="url(#filter0_d_11_392)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        d="M19 33 7 20 19 7"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Back;