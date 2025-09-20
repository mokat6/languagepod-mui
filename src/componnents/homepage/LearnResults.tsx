"use client";
import React, { useState } from "react";
import { RESULTS_TITLE, MONTHS } from "@/data/homepage";
import { Box, Container, MenuItem, Select, Typography } from "@mui/material";
import { richText } from "@/utilities/richText";
import NumberProgress from "./learnResults/NumberProgress";

const styles = {
  wrapper: {
    // bgcolor: theme.palette.neutral.main,
    // bgcolor: "primary.main",
    backgroundImage: 'url("/background/6_bg_how_it_work.webp")',
    // backgroundRepeat: "",
    backgroundSize: "contain",
    // backgroundPosition: "right",
  },
};

function LearnResults() {
  const [months, setMonths] = useState(1);

  const selectComponent = (
    <Select
      value={months}
      onChange={(e) => setMonths(e.target.value as number)}
      variant="outlined" // keeps it inline and minimal
      sx={{
        mx: 1,
        minWidth: 60,
        paddingTop: 0,
      }}
      inputProps={{
        sx: {
          paddingTop: "12px",
          paddingBottom: "12px",
        },
      }}
    >
      {MONTHS.map((n) => (
        <MenuItem key={n} value={n}>
          {n}
        </MenuItem>
      ))}
    </Select>
  );

  return (
    <Box sx={styles.wrapper}>
      <Container>
        <Typography variant="h1" sx={{ typography: { xs: "h3", lg: "h2" }, textAlign: "center", mb: 5 }}>
          {richText(RESULTS_TITLE)}
        </Typography>
        <Typography component="div" sx={{ typography: "body1", textAlign: "center" }}>
          I want to study <strong>30 minutes</strong> a day for {selectComponent} months
        </Typography>
        <NumberProgress months={months} />
      </Container>
    </Box>
  );
}

export default LearnResults;
