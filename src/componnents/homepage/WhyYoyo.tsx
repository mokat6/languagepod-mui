"use client";
import React, { useState, useEffect } from "react";
import { Box, Typography, List, ListItem, Container } from "@mui/material";
import Image from "next/image";

const FEATURES = [
  {
    title: "A clearly structured curriculum",
    text: "Follow our guided study schedule and you'll always know what to do next. No more feeling lost!",
    img: "/why/1_pic_feature@2x.webp",
  },
  {
    title: "Everything you need",
    text: "1,000+ lessons in 6+ comprehensive courses means you can go from true newbie to speaking and reading Chinese all in one place.",
    img: "/why/2_pic_feature@2x.webp",
  },
  {
    title: "See real results",
    text: "With as little as 30 minutes a day, we guarantee you'll see real progress on Yoyo Chinese. It's that good!",
    img: "/why/3_pic_feature@2x.webp",
  },
  {
    title: "A lifetime of learning",
    text: "With many years worth of study materials - including 15K+ vocab flashcards, 10K+ quiz questions, and much more - you can easily review the Chinese you learn so you never lose it again!",
    img: "/why/4_pic_feature@2x.webp",
  },
];

export default function WhyYoyo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // autoplay effect
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURES.length);
    }, 3000); // change every 3s
    return () => clearInterval(id);
  }, [paused]);

  return (
    <Container sx={{ alignSelf: "center" }}>
      <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" } }}>
        {/* Left side = image */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 4,
          }}
        >
          <Image
            src={FEATURES[activeIndex].img}
            alt={FEATURES[activeIndex].title}
            style={{
              maxWidth: "100%",
              height: "auto",
              transition: "transform 0.5s ease",
            }}
            width={1280}
            height={1040}
          />
        </Box>

        {/* Right side = list */}
        <Box sx={{ flex: 1, p: 4 }}>
          <List>
            {FEATURES.map((f, i) => (
              <ListItem
                key={i}
                onMouseEnter={() => {
                  setActiveIndex(i);
                  setPaused(true);
                }}
                onMouseLeave={() => setPaused(false)}
                sx={{
                  cursor: "pointer",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  mb: 2,
                  bgcolor: i === activeIndex ? "grey.100" : "transparent",
                }}
              >
                <Typography variant="h6">{f.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {f.text}
                </Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      </Box>
    </Container>
  );
}
