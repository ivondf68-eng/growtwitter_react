import styled from 'styled-components'

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    width: 436px;
    min-height: 222px;
    padding: 24px;

    gap: 16px;
    text-align: center;

    & svg {
        font-size: 48px;
        color: #e20707;
    }

    @media (max-width: 480px) {
        width: 100%;
    }
`