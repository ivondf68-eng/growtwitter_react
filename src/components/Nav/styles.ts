import { Box, List } from "@mui/material";
import styled from "styled-components";

export const Container = styled(Box)`
    display: flex; 
    flex-direction: column;
    height: 100%;
    min-height: 0

    @media (max-width: 600px) {
        flex-direction: row;
    }
`

export const ListNav = styled(List)`
    @media (max-width: 600px) {
        display: flex;
    }
`

export const BoxProfile = styled(Box)`
    display: flex;
    align-items: center;
    margin-top: auto;

    @media (max-width: 600px) {
        display: none;
    }
`