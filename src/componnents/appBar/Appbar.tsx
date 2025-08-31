import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AppBar, Box, Container, Toolbar } from "@mui/material";
import CommonButton from "../UI/CommonButton";

const Appbar = () => {
  return (
    <AppBar sx={{ position: "sticky" }}>
      <Container>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box display="flex" gap={8}>
            <Image alt="site logo" src="/logo.png" width={479 / 1.8} height={68 / 1.8} />
            <Link href={"courses"}>
              <CommonButton>Courses</CommonButton>
            </Link>
            <Link href={"blog"}>
              <CommonButton>Blog</CommonButton>
            </Link>
            <Link href={"resources"}>
              <CommonButton>Resources</CommonButton>
            </Link>
            <Link href={"plans"}>
              <CommonButton>Plans</CommonButton>
            </Link>
          </Box>
          <Box display="flex" gap={8}>
            <Link href={"login"}>
              <CommonButton>Log in</CommonButton>
            </Link>
            <Link href={"signup"}>
              <CommonButton variant="contained">Sign up for free</CommonButton>
            </Link>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Appbar;
