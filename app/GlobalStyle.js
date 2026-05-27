"use client";

import { createGlobalStyle } from "styled-components";
import color from "./color";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    font-family: "Roboto Mono", monospace;
    font-size: 1rem;
    color: #444;
    line-height: 1.5;
  }

  body,
  html {
    height: 100vh;
    background-color: ${color.background};
  }

  * {
    box-sizing: border-box;
  }

  p {
    margin: 0 0 0.75em;
  }

  a {
    color: black;
  }

  a:visited {
    color: black;
  }

  a:hover {
    background-color: black;
    color: white;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    line-height: 1.2;
    font-weight: 400;
    margin: 0 0 0.5em;
  }
`;

export default GlobalStyle;
