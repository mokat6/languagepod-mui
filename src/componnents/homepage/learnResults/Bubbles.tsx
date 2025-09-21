"use client";
import { Box, Typography } from "@mui/material";
import React, { useEffect, useRef } from "react";
import { RESULTS_MONTHS_BUBBLES } from "@/data/homepage";

const BG_THIRD = (color: string | undefined) => `
linear-gradient(to right, ${color} 0% 38%, transparent 38% 100%), 
linear-gradient(to bottom, #666, #ccc)
`;
const BG_GREY = "linear-gradient(to bottom, #666, #ccc)";

const totalMonths = RESULTS_MONTHS_BUBBLES.length;

function Bubbles({ months }: { months: number }) {
  const prevMonths = useRef(months);

  const monthIndex = RESULTS_MONTHS_BUBBLES.findLastIndex((bubble) => bubble.months === months);
  const prevMonthIndex = RESULTS_MONTHS_BUBBLES.findLastIndex((bubble) => bubble.months === prevMonths.current);

  const progressWidth = `${(monthIndex / (totalMonths - 1)) * 100}% `;
  const progressDelay = Math.abs(monthIndex - prevMonthIndex) * 75; // 75ms

  useEffect(() => {
    prevMonths.current = months;
  }, [months]);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        px: "80px",
        // border: "1px solid green",
        position: "relative",
        userSelect: "none",
        mb: 10,
      }}
    >
      {RESULTS_MONTHS_BUBBLES.map((bubble, idx) => {
        return (
          <Box key={idx} sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Box
              sx={(theme) => ({
                position: "relative",
                height: 80,
                width: 80,
                borderRadius: "50%",
                background: idx === 0 ? BG_THIRD(theme.vars?.palette.primary.main) : BG_GREY,
                backgroundBlendMode: "normal",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "4rem",
              })}
            >
              {bubble.label}
              <Box
                sx={(theme) => ({
                  position: "absolute",
                  borderRadius: "50%",
                  inset: 0,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "4rem",
                  opacity: months === RESULTS_MONTHS_BUBBLES[0].months || months < bubble.months ? 0 : 1,
                  background: theme.vars?.palette.primary.main,
                  transition: `opacity 300ms`,
                  transitionDelay: `${progressDelay}ms`,
                })}
              >
                ✔
              </Box>
            </Box>
            <Typography
              sx={{
                typography: "body2",
                position: "absolute",
                top: "110%",
                textAlign: "center",
                userSelect: "text",
                fontWeight: bubble.months <= months ? 900 : 100,
              }}
            >
              {bubble.text.split(" ").map((part, idx, arr) => (
                <React.Fragment key={idx}>
                  <span style={{ display: idx === arr.length - 1 ? "block" : "inline" }}> {part}</span>
                </React.Fragment>
              ))}
            </Typography>
          </Box>
        );
      })}
      <Box
        sx={{
          position: "absolute",
          inset: "0 120px",
          height: 0,
          marginY: "auto",
          borderTop: "10px dashed",
          borderColor: "neutral.main",
          zIndex: -2,
        }}
      >
        <Box
          sx={{
            top: -10,
            position: "absolute",
            width: progressWidth,
            height: 0,
            borderTop: "10px solid",
            borderColor: "primary.main",
            transition: `width ${progressDelay}ms linear`,
          }}
        />
      </Box>
    </Box>
  );
}

export default Bubbles;
