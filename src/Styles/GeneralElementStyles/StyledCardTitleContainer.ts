import styled from 'styled-components';

export const StyledCardTitleContainer = styled.div`
  & {
    align-items: center;
    justify-content: center;
    display: flex;
    margin-bottom: -25px;
  }
  & span {
    z-index: 1;
    margin-top: -4px;
  }
  & > div {
    height: 37px;
  }
`;
