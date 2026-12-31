import styled from "styled-components";

export const Container = styled.aside`
    display: flex;
    flex-direction: column;
    justify-content: center;

    width: 60%;
    padding: 48px;

    background-color: #2196e8;
    color: #fff;

    h1 {
        font-size: 32px;
        font-weight: 700;
        margin-bottom: 16px;
    }

    .subtitle {
        font-size: 12px;
        margin-bottom: 24px;
        color: #f8efef
    }

    .description {
        font-size: 16px;
        line-height: 1.6;
    }

    @media (max-width: 600px) {
        display: none;
    }
`