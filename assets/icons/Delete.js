import React from "react";
import { SvgCss } from 'react-native-svg/css';

const Delete = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="37"
    height="40"
    fill="none"
    viewBox="0 0 37 40"
  >
    <g filter="url(#filter0_d_2_49)">
      <path
        stroke="#B7FFEE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        d="m28.563 12.778-1.247 17.539A2.88 2.88 0 0 1 24.448 33H12.552a2.88 2.88 0 0 1-2.868-2.683l-1.246-17.54m7.187 5.779v8.666m5.75-8.666v8.666m1.438-14.444V8.444c0-.797-.644-1.444-1.438-1.444h-5.75c-.794 0-1.437.647-1.437 1.444v4.334m-7.188 0h23"
        shapeRendering="crispEdges"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default Delete;