"use client";
import React from "react";
import CommonButton from "../UI/CommonButton";
import { Box, Button, Card, CardActions, CardContent, Container, SxProps, Theme, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { BANNER_HEADING, BANNER_CTA_LABEL, BANNER_SUBHEADING } from "@/data/homepage";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

const Banner = () => {
  // const styles: Record<string, SxProps<Theme>> = { wrapper: (theme) => ({ bgcolor: theme.palette.neutral.main }) };

  const theme = useTheme();

  const styles = {
    wrapper: {
      // bgcolor: theme.palette.neutral.main,
      // bgcolor: "primary.main",
      backgroundImage: 'url("/background/bg_banner.webp")',
      backgroundRepeat: "no-repeat",
      backgroundSize: "contain",
      backgroundPosition: "right",
    },
    accentedSpan: {
      color: "secondary.main",
      backgroundImage: 'url("/line.webp")',
      backgroundRepeat: "no-repeat",
      backgroundPosition: "bottom",
      backgroundSize: "100%",
      paddingBottom: 2,
    },
  };

  return (
    <Box>
      <Container sx={styles.wrapper}>
        <Box display="flex" gap={7} flexDirection={{ xs: "column", md: "row-reverse" }}>
          <Box flex={1} display="flex" alignItems="center">
            {/* video */}
            <video
              src="/landing.mp4" // relative to /public
              playsInline
              controls
              controlsList="nodownload"
              disablePictureInPicture
              preload="none"
              poster="/landing-648.webp"
              style={{
                width: "100%",
                borderRadius: "12px",
                display: "block",
              }}
            />
          </Box>
          <Box
            sx={{
              flex: 1,
            }}
          >
            {/* Learn conversational */}
            <Typography gutterBottom sx={{ typography: { xs: "h3", lg: "h2" } }} component="h2">
              {BANNER_HEADING.map((part, i) => (
                <Box
                  component="span"
                  key={i}
                  sx={{ display: part.break ? "block" : "inline", ...(part.accent && styles.accentedSpan) }}
                >
                  {part.text}
                </Box>
              ))}
            </Typography>
            <Typography variant="body1" sx={{ color: "text.secondary", pb: 2 }}>
              {BANNER_SUBHEADING}
            </Typography>
            <Button variant="contained" sx={{ fontSize: "1.5rem", px: 2, py: 1 }}>
              {BANNER_CTA_LABEL} <PlayArrowIcon fontSize="large" />
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Banner;
