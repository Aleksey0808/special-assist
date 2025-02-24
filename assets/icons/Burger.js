import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Burger = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="50"
    height="43"
    fill="none"
    viewBox="0 0 50 43"
  >
    <g filter="url(#filter0_d_2_42)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
        d="M10 10h30M10 21.5h30M10 33h30"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Burger;