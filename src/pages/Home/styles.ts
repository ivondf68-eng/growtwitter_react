import styled from "styled-components";

export const Header = styled.header`
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    padding: 16px;
    width: 100%;
    min-height: 60px;
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #e0e0e0;
`;