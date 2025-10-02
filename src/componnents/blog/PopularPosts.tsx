import { Box, Divider, Typography } from "@mui/material";
import React from "react";

const data = [
  {
    image: "",
    lessonName:
      "Learn Chinese Pronunciation RIGHT with the (FREE!) Yoyo Chinese Interactive Video & Audio Pinyin Chart",
    link: "",
  },
  {
    image: "",
    lessonName: "[LIVE] How to Read a Chinese Menu 101",
    link: "",
  },
  {
    image: "",
    lessonName: "[LIVE]: How Chinese People Actually Speak",
    link: "",
  },
  {
    image: "",
    lessonName: "Did You Know You Can Use Yoyo Chinese Like a Mobile App?",
    link: "",
  },
  {
    image: "",
    lessonName: "Why do non-Chinese people feel that Chinese is difficult to learn?",
    link: "",
  },
  {
    image: "",
    lessonName: "An Untold Love Story of Me and Yoyo Chinese",
    link: "",
  },
  {
    image: "",
    lessonName: "6 Awesome Authentic Chinese Foods You Need to Know About",
    link: "",
  },
  {
    image: "",
    lessonName: "Frequently Asked Questions About Chinese",
    link: "",
  },
  {
    image: "",
    lessonName: "5 Things Chinese Women Love About Western Men",
    link: "",
  },
  {
    image: "",
    lessonName: "Chinese Insults: How to Name-Call Like a Pro (Part 1)",
    link: "",
  },
  {
    image: "",
    lessonName: "Tone Pairs - The Mandarin Language Hack You've Been Waiting For",
    link: "",
  },
];

function PopularPosts() {
  return (
    <Box>
      <Typography sx={{ color: "primary.main" }}>Popular Posts</Typography>
      <Divider />
      {data.map((item, idx) => (
        <Box key={idx}>{item.lessonName}</Box>
      ))}
    </Box>
  );
}

export default PopularPosts;
