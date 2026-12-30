import styled from "styled-components";
import { Avatar, Box } from "@mui/material";

export const Container = styled(Box)`
    width: 100%;
    padding: 0;
`;

export const Header = styled(Box)`
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 8px;
`;

export const Banner = styled(Box)`
    width: 100%;
    height: 132px;
    background-color: #2196e8;
`;

export const ProfileInfo = styled(Box)`
    padding: 16px;
`;

export const ProfileAvatar = styled(Avatar)`
    margin-top: -65px;
`;
