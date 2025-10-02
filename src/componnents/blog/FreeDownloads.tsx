import { Box, Divider, Typography } from "@mui/material";
import React from "react";

const data = [
  {
    image: "",
    lessonName: "Your Guide to the 3 'De's in Chinese (的, 得 and 地)",
    link: "",
  },
  {
    image: "",
    lessonName: "The Ultimate Guide to Colors in Chinese",
    link: "",
  },
  {
    image: "",
    lessonName: "Your Guide to Articles of Clothing in Chinese",
    link: "",
  },
  {
    image: "",
    lessonName: "Most Essential Chinese Measure Words (PDF)",
    link: "",
  },
  {
    image: "",
    lessonName: "Top 10 Most Common Chinese Mistakes Made by English Speakers",
    link: "",
  },
];

function FreeDownloads() {
  return (
    <Box>
      <Typography sx={{ color: "primary.main" }}>Free Downloads</Typography>
      <Divider />
      {data.map((item, idx) => (
        <Box key={idx}>{item.lessonName}</Box>
      ))}
    </Box>
  );
}

export default FreeDownloads;
