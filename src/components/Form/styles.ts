import styled from "styled-components";

export const Container = styled.form`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 24px;

    width: 40%;
    padding: 48px;
    margin: 20px;

    h2{
        font-size: 24px;
        font-weight: 600;
        color: #2d2d2d;
        text-align: center;
        margin-button: 8px;
    }

    @media (max-width: 600px) {
        width: 100%;
    }
`

export const Field = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
`

export const Label = styled.label`
    font-size: 14px;
    color: #2d2d2d
`

export const Input = styled.input`
  width: 100%;
  padding: 12px 14px;

  border: 1px solid #dddddd;
  border-radius: 8px;
  outline: none;

  font-size: 14px;
`