import React from "react";
import Image from "next/image";
import NextLink from "next/link";
import { Box, Typography, Link as MuiLink } from "@mui/material";
import { RESULTS_NOT_ALL } from "@/data/homepage";

function AndThatsNotAll() {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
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
  );
}

export default AndThatsNotAll;
