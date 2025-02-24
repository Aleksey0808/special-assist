import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Enter = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="38"
    height="39"
    fill="none"
    viewBox="0 0 38 39"
  >
    <g filter="url(#filter0_d_2_53)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        d="M16.882 9.941H9.824C8.264 9.941 7 11.258 7 12.882V29.06C7 30.683 8.264 32 9.824 32h15.529c1.56 0 2.823-1.317 2.823-2.941v-7.353M26.18 7.86a2.744 2.744 0 0 1 3.993 0c1.103 1.149 1.103 3.011 0 4.16L18.052 24.647h-3.993v-4.16z"
        shapeRendering="crispEdges"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Enter;