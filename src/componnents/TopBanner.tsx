"use client";
import { useState } from "react";
import { Box, Typography, IconButton, Collapse } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const sentenceOfTheDay = "一分钱，一分货 (yì fēn qián, yì fēn huò) - - you get what you pay for";

export const TopBanner = () => {
  const [bannerOpen, setBannerOpen] = useState(true);

  return (
    <Collapse
      in={bannerOpen}
      mountOnEnter
      unmountOnExit
      appear={false}
      timeout={1000}
      sx={{
        transitionTimingFunction: "cubic-bezier(0.0, 0.0, 0.1, 1)",
        transformOrigin: "center",
        display: "flex",
        alignItems: "center", // vertical center
      }}
    >
      <Box
        role="banner"
        aria-label="Top banner"
        sx={(theme) => ({
          width: "100%",
          bgcolor: theme.vars?.palette.neutral.main,

          // color: theme.vars?.palette.neutral.contrastText,
          display: "flex",
          alignItems: "center",
          px: 2,
          py: 1,
          boxShadow: 3,
          position: "relative",
          top: 0,
          left: 0,
        })}
      >
        <Typography align="center" sx={{ flexGrow: 1 }}>
          {sentenceOfTheDay}
        </Typography>
        <IconButton onClick={() => setBannerOpen(false)} sx={{ color: "white" }} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>
    </Collapse>
  );
};
