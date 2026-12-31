import styled from "styled-components";

export const Container = styled.div`
    display: grid;
    grid-template-columns: 220px minmax(0px, 650px) 320px;
    justify-content: center;

    width: 100%;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    margin: 0 auto;

    @media (max-width: 600px) {
        grid-template-columns: minmax(0, 1fr);
    }
`;

export const LeftColumn = styled.nav`
    height: 100%;
    min-height: 0;
    overflow-y: auto;
    padding: 16px;
`;

export const MainColumn = styled.main`
    height: 100%;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior-y: contain;

    border-left: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;

    @media (max-width: 600px) {
        width: 100%;
        border: none;
    }
`;

export const RightColumn = styled.aside`
    height: 100%;
    min-height: 0;
    overflow-y: auto;
    padding: 32px;

    @media (max-width: 600px) {
        display: none;
    }
`;
