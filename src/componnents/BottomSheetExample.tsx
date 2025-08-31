"use client";

import { Drawer, Box, Typography, Button } from "@mui/material";
import { useState } from "react";

export default function BottomSheetExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Bottom Sheet</Button>
      <Drawer
        anchor="bottom"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { borderTopLeftRadius: 16, borderTopRightRadius: 16 } }}
      >
        <Box p={2} height="30vh">
          <Typography variant="h6">Bottom Sheet</Typography>
          <Typography>Extra content goes here…</Typography>
        </Box>
      </Drawer>
    </>
  );
}
