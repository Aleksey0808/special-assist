import React from "react";
import { SvgCss } from 'react-native-svg/css';

const DeleteRed = () => {
    const xml = `
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width="33"
    height="35"
    fill="none"
    viewBox="0 0 33 35"
  >
    <g filter="url(#filter0_d_11_306)">
      <path
        stroke="#FF7979"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="m24.813 11.667-1.03 14.166C23.693 27.054 22.66 28 21.413 28h-9.827c-1.246 0-2.28-.946-2.369-2.167l-1.03-14.166m5.938 4.666v7m4.75-7v7m1.188-11.666v-3.5c0-.645-.532-1.167-1.188-1.167h-4.75c-.656 0-1.187.522-1.187 1.167v3.5m-5.938 0h19"
        shapeRendering="crispEdges"
      ></path>
    </g>
  </svg>
    `
     return <SvgCss xml={xml} />
 }
 

export default DeleteRed;