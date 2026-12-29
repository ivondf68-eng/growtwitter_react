import styled from "styled-components";

export const Conversation = styled.div`
    position: relative;
    width: 100%;
`;

export const ThreadLine = styled.div`
    position: absolute;
    left: 35px;
    top: 70px;
    bottom: 120px;
    width: 1px;
    background-color: #cccccc;
    z-index: 10;
    pointer-events: none;
`;

export const Container = styled.article`
    position: relative;
    display: flex;
    gap: 12px;
    padding: 16px;
    border-bottom: 1px solid #e0e0e0;
    width: 100%;

    &.has-replies {
        border-bottom: none;
    }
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
    display: flex;
    align-items: center;
    gap: 5px;
`;