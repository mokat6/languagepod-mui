import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import { JOINUS_TITLE } from "@/data/homepage";

function JoinUs() {
  return (
    <Box sx={{ bgcolor: "neutral.light" }}>
      <Container>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "center", py: 5 }}>
          <Typography component="h1" sx={{ typography: { xs: "h4", md: "h4" }, textAlign: "center" }}>
            {JOINUS_TITLE}
          </Typography>
          <Button size="large" variant="contained">
            Get started
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default JoinUs;
