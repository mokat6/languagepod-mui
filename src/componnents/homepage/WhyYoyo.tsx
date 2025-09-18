"use client";
import React from "react";
import { Box, Typography, List, ListItem, Container, useMediaQuery, useTheme } from "@mui/material";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { type Swiper as SwiperClassType } from "swiper";
import "swiper/css";
import "swiper/css/pagination";

import { WHY_YOYO_FEATURES as FEATURES, WHY_YOYO_SUBTITLE, WHY_YOYO_TITLE } from "@/data/homepage";

export default function WhyYoyo() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const swiperRef = React.useRef<SwiperClassType | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // md = 900px by default
  const [isHovering, setIsHovering] = React.useState(false); // to prevent race condition. updates activeIndex from 2 sources. Move mouse cursor up and down over list items fast, starts glitching

  React.useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.slideToLoop(activeIndex, 0);
    }
  }, [activeIndex]);

  return (
    <Container sx={{ alignSelf: "center" }}>
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, mb: 7 }}>
        <Typography variant="h1" sx={{ typography: { xs: "h3", lg: "h2" } }}>
          {WHY_YOYO_TITLE.map((part, i) => (
            // TODO: create utility function, input - array of text (break, accent), accent style, output - just text
            <Box
              component="span"
              key={i}
              sx={{ display: part.break ? "block" : "inline", ...(part.accent && { color: "secondary.main" }) }}
            >
              {part.text}
            </Box>
          ))}
        </Typography>
        <Typography variant="h5">{WHY_YOYO_SUBTITLE}</Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          "--swiper-pagination-bullet-size": "16px",
          "--swiper-pagination-bullet-inactive-color": (theme) => theme.vars?.palette.text.primary ?? "#999", // opacity applied by Swiper internals
          "--swiper-pagination-color": (theme) => theme.vars?.palette.primary.main ?? "var(--mui-palette-primary-main)",
          "--swiper-pagination-bullet-horizontal-gap": "8px",
          "--swiper-pagination-bottom": "0px",
        }}
        onMouseEnter={() => {
          swiperRef.current?.autoplay.stop();
        }}
        onMouseLeave={() => {
          swiperRef.current?.autoplay.start();
        }}
      >
        {/* Left side = Swiper carousel */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Swiper
            key={isMobile ? "mobile" : "desktop"} // forces remount on breakpoint change
            modules={[Autoplay, ...(isMobile ? [Pagination] : [])]}
            autoplay={{ delay: 3000, disableOnInteraction: isMobile }}
            loop
            pagination={{
              type: "bullets",
            }}
            onSlideChange={(swiper) => {
              if (!isHovering) {
                setActiveIndex(swiper.realIndex);
                console.log("on slide change, and autoplay?.running is true");
              }
            }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            style={{ paddingBottom: "19px" }} // gap between slide and Pagination Element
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
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* TEXT - Mobile - under the carousel */}
          <Box sx={{ display: { xs: "block", md: "none" }, minHeight: 100, mt: 2 }}>
            <Typography variant="h6" color="secondary.main">
              {FEATURES[activeIndex].title}
            </Typography>
            <Typography variant="body2" color="text.primary">
              {FEATURES[activeIndex].text}
            </Typography>
          </Box>
        </Box>

        {/* TEXT - Desktop - list on the right */}
        <Box sx={{ flex: 1, display: { xs: "none", md: "block" }, pl: 4 }}>
          <List onMouseOver={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            {FEATURES.map((f, i) => (
              <ListItem
                key={i}
                sx={{
                  cursor: "pointer",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  mb: 2,
                }}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <Typography
                  sx={{
                    typography: "h5",
                    color: i === activeIndex ? "secondary.main" : "default",
                    fontWeight: i === activeIndex ? 600 : 400,
                    position: "relative",
                  }}
                >
                  {i === activeIndex && (
                    <Image
                      src="/chosen.webp"
                      width={24}
                      height={24}
                      alt="Selected item marker"
                      style={{ position: "absolute", left: -30, top: 3 }}
                    />
                  )}
                  {f.title}
                </Typography>
                <Typography sx={{ typography: "body2", color: "text.secondary" }}>{f.text}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      </Box>
    </Container>
  );
}
