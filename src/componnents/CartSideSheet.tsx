"use client";

import { Drawer, Box, Typography, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";

export default function CartSideSheet() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Cart</Button>
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: 350, borderTopLeftRadius: 16, borderBottomLeftRadius: 16 } }}
      >
        <Box p={2}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">Shopping Cart</Typography>
            <IconButton onClick={() => setOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Example items */}
          <Box mt={2}>
            <Typography>🧢 Cool Hat — $25</Typography>
            <Typography>👟 Sneakers — $80</Typography>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
