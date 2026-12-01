import { setColor } from './Colors';

export const scrollbarStyling = `    
 padding-right: 5px;
&::-webkit-scrollbar {
  width: 6px;
}
&::-webkit-scrollbar-track {
  background: transparent;
}
&::-webkit-scrollbar-thumb {
  background: #808080;
  border-radius: 35px;
}
&::-webkit-scrollbar-thumb:hover {
  background: #555;
}`;

export const addDimensions = (prop, cssProp) => {
  return prop
    ? `
  ${cssProp}: ${typeof prop !== 'boolean' ? `${prop} !important` : 'auto'};
`
    : '';
};

export const addPosition = (
  relative,
  absolute,
  sticky,
  fixed,
  top,
  right,
  bottom,
  left,
) => {
  let position;
  if (relative) {
    position = 'relative';
  } else if (absolute) {
    position = 'absolute';
  } else if (sticky) {
    position = 'sticky';
  } else if (fixed) {
    position = 'fixed';
  } else {
    position = 'static';
  }
  return position !== 'static'
    ? `
  position:${position};
  ${top ? `top:${typeof top !== 'boolean' ? `${top} !important` : '0'};` : ''}
  ${
    right
      ? `right:${typeof right !== 'boolean' ? `${right} !important` : '0'};`
      : ''
  }
  ${
    bottom
      ? `bottom:${typeof bottom !== 'boolean' ? `${bottom} !important` : '0'};`
      : ''
  }
  ${
    left
      ? `left:${typeof left !== 'boolean' ? `${left} !important` : '0'};`
      : ''
  }
  `
    : '';
};

export const addDFontSize = (prop, cssProp) => {
  return prop
    ? `
  ${cssProp}: ${typeof prop !== 'boolean' ? `${prop} !important` : '13px'};
`
    : '';
};

export const addDFontWeight = (prop, cssProp) => {
  return prop
    ? `
  ${cssProp}: ${typeof prop !== 'boolean' ? prop : '500'};
`
    : '';
};

export const addColor = (prop, cssProp) => {
  return prop
    ? `
  ${cssProp}: ${typeof prop !== 'boolean' ? setColor(prop) : '#ccc'};
`
    : '';
};

export const addPaddingOrMargin = (prop, cssProp) => {
  return prop
    ? `
    ${cssProp}: ${typeof prop !== 'boolean' ? `${prop} !important` : '7px'};
  `
    : '';
};

export const addBorder = (prop, cssProp, color) => {
  return prop
    ? `
      ${cssProp}: ${
        typeof prop !== 'boolean'
          ? prop
          : color
          ? `1px solid ${color ? setColor(color) : ''}`
          : '1px solid #dadada'
      };
    `
    : '';
};

export const addScrolling = (prop) => {
  return prop
    ? `
      overflow-y: auto;
      overflow-x: hidden;
      padding-right: 5px;
      &::-webkit-scrollbar {
        width: 6px;
      }
      &::-webkit-scrollbar-track {
        background: #fff;
      }
      &::-webkit-scrollbar-thumb {
        background: #808080;
        border-radius: 35px;
      }
      &::-webkit-scrollbar-thumb:hover {
        background: #555;
      }
    `
    : '';
};

export const addHover = (prop) => {
  return prop
    ? `&:hover {
    font-size: 14px;
    cursor: pointer;
    font-weight: bold;
    text-decoration: none;
  }`
    : '';
};

export const addShadow = (prop) => {
  return prop ? 'box-shadow :0px 4px 3px 0px #80808036;' : '';
};

export const setTextAlignment = (prop, position) => {
  return prop ? `text-align: ${position};` : '';
};

export const setCursorPointer = (prop, cursor) => {
  return prop ? `cursor: ${cursor};` : '';
};

export const addRotation = (prop) => {
  return prop && typeof prop !== 'boolean'
    ? `transform: rotate(${prop}deg);`
    : '';
};

export const setDisplay = (prop, displayType) => {
  return prop ? `display: ${displayType};` : '';
};

export const addWordBreak = (prop) => {
  return prop ? `word-break: ${prop};` : '';
};

export const basicElementStyles = (
  setWidth,
  maxWidth,
  minWidth,
  setHeight,
  maxHeight,
  minHeight,
  relative,
  absolute,
  sticky,
  fixed,
  top,
  right,
  bottom,
  left,
  fontSize,
  fontWeight,
  color,
  backgroundColor,
  padding,
  paddingTop,
  paddingRight,
  paddingBottom,
  paddingLeft,
  margin,
  marginRight,
  marginTop,
  marginLeft,
  marginBottom,
  border,
  borderColor,
  borderTop,
  borderBottom,
  borderLeft,
  borderRight,
  scrollable,
  hoverable,
  shadowed,
  textCenter,
  textRight,
  textLeft,
  textJustify,
  cursorPointer,
  rotation,
  inlineFlex,
  inlineBlock,
  width,
  wordBreak,
) => {
  return `
  ${addDimensions(setWidth, 'width')}
  ${addDimensions(maxWidth, 'max-width')}
  ${addDimensions(minWidth, 'min-width')}
  ${addDimensions(setHeight, 'height')}
  ${addDimensions(maxHeight, 'max-height')}
  ${addDimensions(minHeight, 'min-height')}
  ${addPosition(relative, absolute, sticky, fixed, top, right, bottom, left)}
  ${addColor(color, 'color')}
  ${addColor(backgroundColor, 'background-color')}
  ${addDFontSize(fontSize, 'font-size')}
  ${addDFontWeight(fontWeight, 'font-weight')}
  ${addPaddingOrMargin(padding, 'padding')}
  ${addPaddingOrMargin(paddingTop, 'padding-top')}
  ${addPaddingOrMargin(paddingRight, 'padding-right')}
  ${addPaddingOrMargin(paddingBottom, 'padding-bottom')}
  ${addPaddingOrMargin(paddingLeft, 'padding-left')}
  ${addPaddingOrMargin(margin, 'margin')}
  ${addPaddingOrMargin(marginTop, 'margin-top')}
  ${addPaddingOrMargin(marginBottom, 'margin-bottom')}
  ${addPaddingOrMargin(marginRight, 'margin-right')}
  ${addPaddingOrMargin(marginLeft, 'margin-left')}
  ${addBorder(border, 'border', borderColor)}
  ${addBorder(borderTop, 'border-top', borderColor)}
  ${addBorder(borderRight, 'border-right', borderColor)}
  ${addBorder(borderLeft, 'border-left', borderColor)}
  ${addBorder(borderBottom, 'border-bottom', borderColor)}
  ${addScrolling(scrollable)}
  ${addHover(hoverable)}
  ${addShadow(shadowed)}
  ${setTextAlignment(textCenter, 'center')}
  ${setTextAlignment(textRight, 'right')}
  ${setTextAlignment(textLeft, 'left')}
  ${setTextAlignment(textJustify, 'justify')}
  ${setCursorPointer(cursorPointer, 'pointer')}
  ${addRotation(rotation)}
  ${setDisplay(inlineFlex, 'inline-flex')}
  ${setDisplay(inlineBlock, 'inline-block')}
  ${addWordBreak(wordBreak)}
  `;
};
