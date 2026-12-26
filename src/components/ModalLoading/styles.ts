import styled from 'styled-components'

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    width: 416px;
    min-height: 212px;
    padding: 24px;

    text-align: center;

    @media (max-width: 480px) {
        width: 100%;
    }
`