"use client";
import React, { useState } from "react";
import { RESULTS_TITLE, MONTHS, RESULTS_TITLE2 } from "@/data/homepage";
import { Box, Container, MenuItem, Select, Typography } from "@mui/material";
import { richText } from "@/utilities/richText";
import Bubbles from "./learnResults/Bubbles";
import { RESULTS_MONTHS_BUBBLES } from "@/data/homepage";
import MobileStats from "./learnResults/MobileStats";
import Cards from "./learnResults/Cards";
import SelectMonth from "./learnResults/SelectMonth";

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

const uniqueMonths = [...new Set(RESULTS_MONTHS_BUBBLES.map((bubble) => bubble.months))];

function LearnResults() {
  const [months, setMonths] = useState(1);
  const monthIndex = uniqueMonths.findIndex((uniqueMonth) => uniqueMonth === months);

  return (
    <Box sx={styles.wrapper}>
      <Container>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <Typography variant="h1" sx={{ typography: { xs: "h3", lg: "h2" }, textAlign: "center", mb: 5 }}>
            {richText(RESULTS_TITLE)}
          </Typography>
          <Typography component="div" sx={{ typography: "body1", textAlign: "center" }}>
            I want to study <strong>30 minutes</strong> a day for <SelectMonth months={months} setMonths={setMonths} />
            months
          </Typography>
          <Box display={{ xs: "none", md: "block" }}>
            <Bubbles months={months} />
          </Box>
          <Typography component="h2" sx={{ typography: "h4", color: "primary.main", textAlign: "center" }}>
            {RESULTS_TITLE2}
          </Typography>
          <Box sx={{ display: { xs: "block", md: "none" } }}>
            <MobileStats monthIndex={monthIndex} />
          </Box>
          <Cards monthIndex={monthIndex} />
        </Box>
      </Container>
    </Box>
  );
}

export default LearnResults;
