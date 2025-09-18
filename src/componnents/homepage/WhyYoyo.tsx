"use client";
import React from "react";
import { Box, Typography, List, ListItem, Container } from "@mui/material";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const FEATURES = [
  {
    title: "A clearly structured curriculum",
    text: "Follow our guided study schedule and you'll always know what to do next. No more feeling lost!",
    img: "/why/1_pic_feature@2x.webp",
  },
  {
    title: "Everything you need",
    text: "1,000+ lessons in 6+ comprehensive courses means you can go from true newbie to speaking and reading Chinese all in one place.",
    img: "/why/2_pic_feature@2x.webp",
  },
  {
    title: "See real results",
    text: "With as little as 30 minutes a day, we guarantee you'll see real progress on Yoyo Chinese. It's that good!",
    img: "/why/3_pic_feature@2x.webp",
  },
  {
    title: "A lifetime of learning",
    text: "With many years worth of study materials - including 15K+ vocab flashcards, 10K+ quiz questions, and much more - you can easily review the Chinese you learn so you never lose it again!",
    img: "/why/4_pic_feature@2x.webp",
  },
];

export default function WhyYoyo() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <Container sx={{ alignSelf: "center" }}>
      <Box sx={{ display: "flex" }}>
        {/* Left side = Swiper carousel */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            // style={{ width: "100%", height: "auto" }}
            // style={{ width: "100%", maxWidth: "500px" }} // 👈 limit horizontal growth
          >
            {FEATURES.map((f, i) => (
              <SwiperSlide key={i}>
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <Image
                    src={f.img}
                    alt={f.title}
                    width={1280}
                    height={1040}
                    style={{ width: "100%", height: "auto", maxWidth: "600px" }}
                  />
                  {/* Only visible on mobile */}
                  <Box sx={{ display: { xs: "block", md: "none" }, mt: 2, textAlign: "center" }}>
                    <Typography variant="h6">{f.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {f.text}
                    </Typography>
                  </Box>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>

        {/* Right side = list, hidden on mobile */}
        <Box sx={{ flex: 1, display: { xs: "none", md: "block" } }}>
          <List>
            {FEATURES.map((f, i) => (
              <ListItem
                key={i}
                sx={{
                  cursor: "pointer",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  mb: 2,
                  bgcolor: i === activeIndex ? "grey.100" : "transparent",
                }}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <Typography variant="h6">{f.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {f.text}
                </Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      </Box>
    </Container>
  );
}
