"use client";
import NewsletterSignup from "@/componnents/blog/NewsletterSignup";
import PopularPosts from "@/componnents/blog/PopularPosts";
import { Box, Container } from "@mui/material";
import Grid from "@mui/material/Grid";
import React, { ReactNode } from "react";

export default function BlogLayout({
  children,
  sidebarItems,
}: {
  children: ReactNode;
  sidebarItems?: React.ReactNode;
}) {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Box>{children}</Box>
        </Grid>

        {/* sidebar */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box display="flex" flexDirection="column" gap={4}>
            {sidebarItems}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
