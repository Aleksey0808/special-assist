import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Sound = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="46"
    height="42"
    fill="none"
    viewBox="0 0 46 42"
  >
    <g filter="url(#filter0_d_11_778)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        d="M29.285 14.814a8.65 8.65 0 0 1 0 12.372m5.029-17.32a15.57 15.57 0 0 1 0 22.268m-22.717-5.885h-2.82c-.981 0-1.777-.784-1.777-1.75v-6.998c0-.966.796-1.75 1.778-1.75h2.819l8.368-8.235C21.085 6.414 23 7.194 23 8.753v24.494c0 1.559-1.915 2.34-3.035 1.237z"
        shapeRendering="crispEdges"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Sound;