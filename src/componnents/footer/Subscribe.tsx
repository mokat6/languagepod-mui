"use client";
import { Box, Button, InputBase, Typography } from "@mui/material";
import React, { useState } from "react";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";

function Subscribe() {
  const [emailInput, setEmailInput] = useState("");
  const [showingError, setShowingError] = useState(false);
  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailRegex.test(emailInput)) {
      setShowingError(false);
      alert("subscribed with email: " + emailInput);
    } else {
      setShowingError(true);
    }
  };

  return (
    <Box>
      <Box
        component="form"
        onSubmit={handleSubscribe}
        sx={{
          borderRadius: 22,
          bgcolor: "white",
          display: "flex",
          position: "relative",
          height: 46,
          overflow: "hidden",
        }}
      >
        <InputBase
          sx={{ background: "white", borderRadius: 22, minWidth: 0, flex: 1, px: 2, color: "black" }}
          placeholder="Email address"
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
        />
        <Button
          variant="contained"
          type="submit"
          sx={{ borderRadius: 22, height: "100%", m: 0 }}
          endIcon={<SendOutlinedIcon />}
        >
          Subscribe
        </Button>
      </Box>
      {showingError && (
        <Typography sx={{ color: "error.main", pt: 3, textAlign: "center" }}>
          Please enter a valid email address.
        </Typography>
      )}
    </Box>
  );
}

export default Subscribe;
