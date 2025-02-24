import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Players = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="34"
    height="30"
    fill="none"
    viewBox="0 0 34 30"
  >
    <g filter="url(#filter0_d_11_845)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M22 23h5v-2a3 3 0 0 0-5.356-1.857M22 23H12m10 0v-2c0-.656-.126-1.283-.356-1.857M12 23H7v-2a3 3 0 0 1 5.356-1.857M12 23v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 0 1 9.288 0M20 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0m6 3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m-14 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0"
        shapeRendering="crispEdges"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Players;