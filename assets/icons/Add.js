import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Add = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="79"
    height="79"
    fill="none"
    viewBox="0 0 79 79"
  >
    <g filter="url(#filter0_d_6_86)">
      <circle
        cx="39.5"
        cy="39.5"
        r="32"
        stroke="#B7FFEE"
        strokeWidth="3"
        shapeRendering="crispEdges"
      ></circle>
    </g>
    <g filter="url(#filter1_d_6_86)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
        d="M39.5 26v13.5m0 0V53m0-13.5H52m-12.5 0H27"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Add;