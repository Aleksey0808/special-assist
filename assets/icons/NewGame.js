import React from "react";
import { SvgXml } from "react-native-svg";

const NewGame = () => {
    const xml = `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      fill="none"
      viewBox="0 0 32 32"
    >
      <g>
        <path
          stroke="#B7FFEE"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M16 13v3m0 0v3m0-3h3m-3 0h-3m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0"
          shapeRendering="crispEdges"
        ></path>
      </g>
    </svg>
    `;
    return <SvgXml xml={xml} />;
};

export default NewGame;
