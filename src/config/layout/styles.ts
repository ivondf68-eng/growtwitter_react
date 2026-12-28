import styled from "styled-components";

export const Container = styled.div`
    display: grid;
    grid-template-columns: 250px minmax(400px, 650px) 320px;
    justify-content: center;

    width: 100%;
    min-height: 100vh;
    margin: 0 auto;
`;

export const LeftColumn = styled.nav`
    position: sticky;
    top: 0;
    height: 100vh;
    padding: 16px;
`;

export const MainColumn = styled.main`
    min-height: 100vh;
    border-left: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;
    padding: 16px;
`;

export const RightColumn = styled.aside`
    position: sticky;
    top: 0;
    height: 100vh;
    padding: 32px;
`;