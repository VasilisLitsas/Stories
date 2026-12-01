import { keyframes } from 'styled-components';

export const rotate = (from, to) => keyframes`
  from {
    transform: rotate(${from}deg);
  }
  to {
    transform: rotate(${to}deg);
  }
`;

export const fade = keyframes`
  0%   { opacity:1; }
  50%  { opacity:0.4; }
  100% { opacity:1; }
`;

export const fillCircle = (from, to) => keyframes` 
from {
  stroke-dashoffset: ${from};
  }
  to {
    stroke-dashoffset: ${to};
  }
`;
