import React from "react";
import { SxProps, Theme } from "@mui/material/styles";
import { Box } from "@mui/material";

type AccentStyle = SxProps<Theme>;

type RichText = {
  text: string;
  break?: boolean;
  accent?: boolean;
}[];

const defaultAccent: AccentStyle = { color: "secondary.main" };

export function richText(richText: RichText, accentStyle: AccentStyle = defaultAccent) {
  return richText.map((part, i) => {
    const partStyle = {
      display: part.break ? "block" : "inline",
      ...(part.accent && accentStyle),
    };

    return (
      <Box component="span" key={i} sx={partStyle}>
        {part.text}
      </Box>
    );
  });
}
