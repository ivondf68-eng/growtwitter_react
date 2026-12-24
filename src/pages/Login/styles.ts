import styled from "styled-components";

export const Container = styled.main`
  display: flex;
  justify-content: center;
  align-items: center;

  min-height: 100vh;
  width: 100%;

  padding: 24px;
  background-color: #f2f2f2;
`

export const Card = styled.div`
  display: flex;

  width: 100%;
  max-width: 900px;
  min-height: 400px;

  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;

  box-shadow: 0 2px 12px #000;

  @media (max-width: 640px) {
    flex-direction: column;

    & > aside,
    & > form {
      width: 100%;
    }
  }
`