import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Rules = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="28"
    fill="none"
    viewBox="0 0 32 28"
  >
    <g filter="url(#filter0_d_6_51)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M16 8.253v13m0-13C14.832 7.477 13.246 7 11.5 7S8.168 7.477 7 8.253v13C8.168 20.477 9.754 20 11.5 20s3.332.477 4.5 1.253m0-13C17.168 7.477 18.753 7 20.5 7s3.332.477 4.5 1.253v13C23.832 20.477 22.247 20 20.5 20s-3.332.477-4.5 1.253"
        shapeRendering="crispEdges"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Rules;