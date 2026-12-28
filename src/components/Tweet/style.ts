import styled from "styled-components";

export const Container = styled.article`
    display: flex;
    gap: 12px;
    padding: 16px;
    border-bottom: 1px solid #e0e0e0;
    width: 100%;
`;

export const Content = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
`;

export const Header = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const UserInfo = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const Message = styled.div`
    margin-top: 8px;
    font-size: 16px;
    line-height: .5;
    color: #2d2d2d;
`;

export const Actions = styled.div`
    display: flex;
    margin-top: 12px;
    gap: 30px;
`;

export const Count = styled.div`
    gap: 25px;
`;