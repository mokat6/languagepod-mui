import { Box, Card, Container, Paper, Typography } from "@mui/material";
import React from "react";
import { HOWITWORK_TITLE, HOWITWORK_DATA } from "@/data/homepage";
import Image from "next/image";
const styles = {
  wrapper: {
    // bgcolor: theme.palette.neutral.main,
    // bgcolor: "primary.main",
    backgroundImage: 'url("/background/6_bg_how_it_work.webp")',
    // backgroundRepeat: "",
    backgroundSize: "contain",
    // backgroundPosition: "right",
  },
};

function HowItWork() {
  return (
    <Box sx={styles.wrapper}>
      <Container>
        <Typography variant="h1" sx={{ typography: { xs: "h3", lg: "h2" }, textAlign: "center", mb: 5 }}>
          {HOWITWORK_TITLE.map((part, i) => (
            <Box
              component="span"
              key={i}
              sx={{ display: part.break ? "block" : "inline", ...(part.accent && { color: "secondary.main" }) }}
            >
              {part.text}
            </Box>
          ))}
        </Typography>

        <Box sx={{ display: "flex", gap: { xs: 4, md: 10, lg: 13 }, flexDirection: { xs: "column", md: "row" } }}>
          {HOWITWORK_DATA.map((item, ind) => {
            return (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  flex: 1,
                  alignItems: "center",
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 2 }}>
                  <Image alt="title number" src={`/how/numba${ind + 1}.webp`} height={50} width={50} />
                  <Typography sx={{ typography: "h4", fontWeight: 600, color: "primary.main" }}>
                    {item.title}{" "}
                  </Typography>
                </Box>

                <Paper elevation={20} sx={{ bgcolor: "transparent", borderRadius: 4, maxWidth: 400 }}>
                  <Image
                    alt="lesson - image"
                    src={item.image}
                    width={698}
                    height={480}
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </Paper>

                <Typography sx={{ typography: "body1" }}>{item.text}</Typography>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}

export default HowItWork;
