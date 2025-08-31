"use client";
import React from "react";
import CommonButton from "../UI/CommonButton";
import { Box, SxProps, Theme } from "@mui/material";
import { useTheme } from "@mui/material/styles";

const Banner = () => {
  // const styles: Record<string, SxProps<Theme>> = { wrapper: (theme) => ({ bgcolor: theme.palette.huise.main }) };

  const theme = useTheme();

  const styles = {
    wrapper: {
      // bgcolor: theme.palette.huise.main,
      bgcolor: "primary.main",
    },
  };

  return (
    <Box sx={styles.wrapper}>
      Banner
      <CommonButton variant="contained">ads</CommonButton>
    </Box>
  );
};

export default Banner;
