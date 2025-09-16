"use client";
import { Box, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Divider from "@mui/material/Divider";

const DATA = [
  {
    id: 1,
    label: "Lesson Videos",
    countSuffix: "",
    count: 1000,
    duration: 1700,
  },
  {
    id: 2,
    label: "Students",
    countSuffix: "K",
    count: 500,
    duration: 1700,
  },
  {
    id: 3,
    label: "Lessons Learned",
    countSuffix: "M",
    count: 2,
    duration: 500,
  },
  {
    id: 4,
    label: "YouTube Views",
    countSuffix: "M",
    count: 20,
    duration: 900,
  },
];

function ProjectData() {
  const [counts, setCounts] = useState(() => DATA.map(() => 0));

  useEffect(() => {
    const startTime = performance.now();

    function step(now: number) {
      let done = true;

      setCounts(
        DATA.map((item) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / item.duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);

          if (progress < 1) done = false;
          return Math.floor(item.count * eased);
        })
      );

      if (!done) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }, []);

  return (
    <Box sx={{ display: "flex", bgcolor: "neutral.main", flexWrap: "wrap", justifyContent: "center" }}>
      {DATA.map((item, i) => {
        return (
          <React.Fragment key={item.id}>
            <Box
              sx={{
                maxWidth: { xs: "auto", md: 200, lg: 300 },
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                p: { xs: 2, sm: 3, md: 4 },
                flex: {
                  xs: "1 1 50%",
                  sm: "1 1 0%",
                },
              }}
            >
              <Typography component="h1" sx={{ typography: { xs: "h4", md: "h3" } }}>
                {counts[i]}
                {item.countSuffix}+
              </Typography>
              <Typography component="p" variant="body2">
                {item.label}
              </Typography>
            </Box>
            {i < DATA.length - 1 && (
              <Divider
                flexItem
                orientation="vertical"
                aria-hidden="true"
                sx={{ display: { xs: "none", md: "block" }, my: 4 }}
                variant="middle"
              />
            )}
          </React.Fragment>
        );
      })}
    </Box>
  );
}

export default ProjectData;
