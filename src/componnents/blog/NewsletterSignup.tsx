import { Box, Button, Divider, InputBase, Typography } from "@mui/material";
import React from "react";

type NewsletterSignupProps = {
  textMessage: string;
};

function NewsletterSignup({ textMessage }: NewsletterSignupProps) {
  return (
    <Box>
      <Typography sx={{ color: "primary.main" }}>Newsletter</Typography>
      <Divider />
      <Typography>{textMessage}</Typography>
      <InputBase />
      <Button variant="contained">Subscribe</Button>
    </Box>
  );
}

export default NewsletterSignup;
