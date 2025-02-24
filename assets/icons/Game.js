import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Game = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="none"
    viewBox="0 0 32 32"
  >
    <g filter="url(#filter0_d_11_846)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        d="M16 25a9 9 0 1 0 0-18 9 9 0 0 0 0 18"
      ></path>
      <g filter="url(#filter1_d_11_846)">
        <path
          stroke="#B7FFEE"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          d="M15 13v.01"
        ></path>
      </g>
      <g filter="url(#filter2_d_11_846)">
        <path
          stroke="#B7FFEE"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          d="M19 12v.01"
        ></path>
      </g>
      <g filter="url(#filter3_d_11_846)">
        <path
          stroke="#B7FFEE"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          d="M18 16v.01"
        ></path>
      </g>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Game;