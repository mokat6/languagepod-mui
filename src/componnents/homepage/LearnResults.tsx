"use client";
import React, { useState } from "react";
import { RESULTS_TITLE, RESULTS_TITLE2, RESULTS_NOT_ALL } from "@/data/homepage";
import { Box, Button, Container, MenuItem, Paper, Select, Typography, Link as MuiLink } from "@mui/material";
import { richText } from "@/utilities/richText";
import Bubbles from "./learnResults/Bubbles";
import { RESULTS_MONTHS_BUBBLES } from "@/data/homepage";
import MobileStats from "./learnResults/MobileStats";
import Cards from "./learnResults/Cards";
import SelectMonth from "./learnResults/SelectMonth";
import Image from "next/image";
import NextLink from "next/link";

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
            I want to study <strong>30 minutes</strong> a day for{" "}
            <SelectMonth options={uniqueMonths} months={months} setMonths={setMonths} />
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

          <Box sx={{ display: { xs: "none", md: "flex" }, justifyContent: "center", py: 5 }}>
            <Button variant="contained" size="large" sx={{ fontSize: "1.5rem", px: 2, py: 1 }}>
              Get started
            </Button>
          </Box>

          <Box sx={{ display: { xs: "none", md: "flex" }, justifyContent: "space-between", alignItems: "center" }}>
            <Typography sx={{ typography: "h4" }}>{RESULTS_NOT_ALL.title}</Typography>
            {RESULTS_NOT_ALL.list.map((item, idx) => (
              <Box key={idx} sx={{ maxWidth: 120, boxSizing: "content-box", textAlign: "center" }}>
                <MuiLink
                  component={NextLink}
                  href={item.url}
                  sx={{
                    fontSize: 0,
                  }}
                >
                  <Image
                    alt="list item"
                    src={item.logo}
                    width={168}
                    height={168}
                    style={{ width: "80%", height: "auto", borderRadius: "50%" }}
                  />

                  <Typography sx={{ mt: 1 }}>{item.text}</Typography>
                </MuiLink>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default LearnResults;
