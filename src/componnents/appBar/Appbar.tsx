"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AppBar, Box, Container, Toolbar } from "@mui/material";
import CommonButton from "../UI/CommonButton";

const LOGO_WIDTH = 479;
const LOGO_HEIGHT = 68;

const MENU_BUTTONS = [
  { url: "courses", label: "Courses" },
  { url: "blog", label: "Blog" },
  { url: "resources", label: "Resources" },
  { url: "plans", label: "Plans" },
];

const Appbar = () => {
  return (
    <AppBar sx={{ position: "sticky" }}>
      <Container sx={{ px: { xs: 0, md: 3 } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            columnGap: 3,
            alignItems: "center",
            p: { xs: 0, md: 2 },
          }}
        >
          {/* LOGO */}
          <Box
            sx={{
              position: "relative",
              width: { xs: LOGO_WIDTH / 2.4, lg: LOGO_WIDTH / 1.6 },
              height: { xs: LOGO_HEIGHT / 2.4, lg: LOGO_HEIGHT / 1.8 },
              ml: { xs: 3, md: 0 },
              my: 1.5,
            }}
          >
            <Link href="/">
              <Image alt="site logo" src="/logo.png" fill />
            </Link>
          </Box>

          {/* MENU BUTTONS */}
          <Box
            sx={{
              display: "flex",
              gap: 3,
              flex: 1,
              flexBasis: { xs: "100%", md: "auto" },
              order: { xs: 3, md: 2 },
              bgcolor: { xs: "neutral.light", md: "transparent" },
            }}
          >
            {MENU_BUTTONS.map((item) => (
              <Link href={item.url} key={item.url}>
                <CommonButton variant="nav">{item.label}</CommonButton>
              </Link>
            ))}
          </Box>

          {/* SIGN UP  */}
          <Box sx={{ display: "flex", gap: 8, order: { xs: 2, md: 3 }, mr: { xs: 3, md: 0 } }}>
            <Link href={"login"}>
              <CommonButton variant="text">Log in</CommonButton>
            </Link>
            <Box sx={{ display: { xs: "none", lg: "inline" } }}>
              <Link href={"signup"}>
                <CommonButton variant="contained">Sign up for free</CommonButton>
              </Link>
            </Box>
          </Box>
        </Box>
      </Container>
    </AppBar>
  );
};

export default Appbar;
