import { Box, Divider, Typography } from "@mui/material";
import React from "react";

const data = [
  {
    image: "",
    lessonName: "Chinese Is Easier Than You Think",
    link: "",
  },
  {
    image: "",
    lessonName: "What Is Pinyin?",
    link: "",
  },
  {
    image: "",
    lessonName: "An Introduction to the Tones",
    link: "",
  },
  {
    image: "",
    lessonName: "The 1st and 2nd Tones",
    link: "",
  },
  {
    image: "",
    lessonName: "Numbers 0-10",
    link: "",
  },
];

function FreeLessons() {
  return (
    <Box>
      <Typography sx={{ color: "primary.main" }}>Free Lessons</Typography>
      <Divider />
      {data.map((item, idx) => (
        <Box key={idx}>{item.lessonName}</Box>
      ))}
    </Box>
  );
}

export default FreeLessons;
