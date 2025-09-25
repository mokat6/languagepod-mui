import { Box, Container, Typography } from "@mui/material";
import React from "react";
import { COMPETITION } from "@/data/homepage";
import Image from "next/image";

function Competition() {
  return (
    <Box sx={{ bgcolor: "neutral.light" }}>
      <Container>
        <Typography component="h1" sx={{ typography: "h3", color: "primary.main", my: 5 }}>
          {COMPETITION.title}
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "center", md: "start" },
            gap: 10,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              flexBasis: "50%",
              gap: 2,
              order: { xs: 2, md: 1 },
              mb: 4,
            }}
          >
            <Typography component="h2" sx={{ typography: "h5", fontWeight: 500 }}>
              {COMPETITION.heading1}
            </Typography>
            <Typography>{COMPETITION.text}</Typography>
          </Box>
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              flexBasis: "50%",
              order: { xs: 1, md: 2 },
              maxWidth: { xs: "70%", md: "auto" },
            }}
          >
            <Image
              src="/competition.webp"
              alt="other brands"
              width={1240}
              height={840}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Competition;
