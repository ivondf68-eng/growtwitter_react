import styled from "styled-components";

export const Header = styled.header`
    position: sticky;
    top: -16px;
    z-index: 10;
    display: flex;
    align-items: center;

    width: 100%;
    min-height: 45px;
    padding: 5px 0;

    backdrop-filter: blur(10px);
    background-color: rgba(255, 255, 255, 0.85);

    border-bottom: 1px solid #e0e0e0;
`;