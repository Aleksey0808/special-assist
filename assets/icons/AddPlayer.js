import React from "react";
import { SvgCss } from 'react-native-svg/css';

const AddPlayer = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="39"
    height="39"
    fill="none"
    viewBox="0 0 39 39"
  >
    <g filter="url(#filter0_d_8_483)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        d="M27.833 15.333V19.5m0 0v4.167m0-4.167H32m-4.167 0h-4.166m-2.778-6.944a5.556 5.556 0 1 1-11.111 0 5.556 5.556 0 0 1 11.11 0M7 30.61a8.333 8.333 0 0 1 16.667 0V32H7z"
        shapeRendering="crispEdges"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default AddPlayer;