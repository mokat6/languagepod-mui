"use client";
import React, { useState } from "react";
import { QA_TITLE, QA_DATA } from "@/data/qa";
import { Box, Button, Container, styled, Typography } from "@mui/material";
import { richText } from "@/utilities/richText";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import { ExpandMoreRounded } from "@mui/icons-material";
import { keyframes } from "@mui/material";

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;

const INIT_NUMBER_OF_QUESTIONS = 5;

// TODO: rething this animation effect. Do I need it like that? better way to implement it ?

const FadeAccordion = styled(Accordion, {
  shouldForwardProp: (prop) => prop !== "idx" && prop !== "isShowingMore",
})<{ idx: number; isShowingMore: boolean }>(({ idx, isShowingMore }) => {
  const untouchables = idx < INIT_NUMBER_OF_QUESTIONS;
  if (untouchables) return {};
  console.log("idx >> ", idx);
  const animationDelay = isShowingMore ? `` : `${(5 - idx) * 0.1}s`;
  return {
    opacity: isShowingMore ? 1 : 0,
    animation: `${isShowingMore ? fadeIn : fadeOut} 0.3s ease forwards`,
    animationDelay,
  };
});

const FadeAccordion1 = styled(Accordion)(({ idx, isShowingMore }: { idx: number; isShowingMore: boolean }) => ({
  opacity: 0,
  animation: `${isShowingMore ? fadeIn : fadeOut} 0.3s ease forwards`,
  animationDelay: `${idx * 0.05}s`,
}));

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

function QaSection() {
  const [isShowingMore, setIsShowingMore] = useState(false);
  const [visibleItems, setVisibleItems] = useState(INIT_NUMBER_OF_QUESTIONS);

  // const data = isShowingMore ? QA_DATA : QA_DATA.slice(0, INIT_NUMBER_OF_QUESTIONS);
  const data = QA_DATA.slice(0, visibleItems);

  const handleToggle = () => {
    if (isShowingMore) {
      // Fade out first
      setIsShowingMore(false);
      // Remove items after animation (300ms)
      for (let i = QA_DATA.length; i >= INIT_NUMBER_OF_QUESTIONS; i--) {
        const timeout = QA_DATA.length - i;
        setTimeout(() => setVisibleItems(i), 100 * timeout);
      }
    } else {
      // Add items immediately and fade in
      // setVisibleItems(QA_DATA.length);
      setIsShowingMore(true);
      for (let i = INIT_NUMBER_OF_QUESTIONS + 1; i <= QA_DATA.length; i++) {
        const timeout = i - INIT_NUMBER_OF_QUESTIONS;
        setTimeout(() => setVisibleItems(i), 100 * timeout);
      }
    }
  };
  return (
    <Box sx={{ background: styles.wrapper }}>
      <Container>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            alignItems: "center",
          }}
        >
          <Typography component="h1" sx={{ typography: "h3", textAlign: "center" }}>
            {richText(QA_TITLE)}
          </Typography>

          <Box>
            {data.map((item, idx) => (
              <FadeAccordion
                isShowingMore={isShowingMore}
                idx={idx}
                key={item.id}
                defaultExpanded={idx === 0}
                sx={{
                  bgcolor: idx % 2 === 0 ? "neutral.main" : "neutral.light",
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreRounded fontSize="large" />}>
                  <Typography component="h2" sx={{ typography: "h5", fontWeight: 500 }}>
                    {item.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography>{item.answer}</Typography>
                </AccordionDetails>
              </FadeAccordion>
            ))}
          </Box>

          <Button
            size="large"
            sx={{ typography: "h5" }}
            endIcon={
              <ExpandMoreRounded sx={{ rotate: isShowingMore ? "180deg" : "none", transition: "rotate 0.3s ease" }} />
            }
            onClick={handleToggle}
          >
            {isShowingMore ? "Less" : "More"}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default QaSection;
