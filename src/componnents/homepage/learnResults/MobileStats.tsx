import { RESULTS_STATS, RESULTS_TITLE2 } from "@/data/homepage";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";

function MobileStats({ monthIndex }: { monthIndex: number }) {
  return (
    <Box
      sx={{
        width: "100%",
        position: "relative",
      }}
    >
      <Image
        alt="learning stats"
        src="/learn_results/stats_mobile.webp"
        width={670}
        height={532}
        style={{ width: "100%", height: "auto" }}
      />
      {[
        { id: 0, left: "28%", top: "17%" },
        { id: 1, left: "10.5%", top: "47%" },
        { id: 2, left: "85%", top: "53%" },
        { id: 3, left: "79%", top: "18%" },
      ].map((position) => (
        <Typography
          key={position.id}
          sx={{
            typography: "h4",
            fontWeight: 700,
            color: "#000",
            position: "absolute",
            left: position.left,
            top: position.top,
            fontSize: "5vw",
          }}
        >
          {RESULTS_STATS.find((stat) => stat.id === position.id)?.values[monthIndex]}
        </Typography>
      ))}
      <Typography
        component="h2"
        sx={{
          typography: "h4",
          fontWeight: 700,
          fontSize: "5vw",
          color: "primary.main",
          textAlign: "center",
          position: "absolute",
          inset: "78% 0",
        }}
      >
        {RESULTS_TITLE2}
      </Typography>
    </Box>
  );
}

export default MobileStats;
