import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Close = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="36"
    height="35"
    fill="none"
    viewBox="0 0 36 35"
  >
    <g filter="url(#filter0_d_2_47)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
        d="M8 27 28 8M8 8l20 19"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Close;