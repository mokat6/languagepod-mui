"use client";
import { Box, Card, CardActions, CardContent, CardHeader, CardMedia, Chip, Rating, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { TESTIMONIALS_TITLE, TESTIMONIALS_DATA } from "@/data/testimonials";
import { richText } from "@/utilities/richText";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { type Swiper as SwiperClassType } from "swiper";

function Testimonials() {
  const [filter, setFilter] = useState<number | null>(null);

  const filteredData = TESTIMONIALS_DATA.data.filter((item) => {
    if (filter === null) return true;
    return item.key.includes(filter);
  });

  return (
    <Box>
      <Typography component="h1" sx={{ typography: "h3", my: 5 }}>
        {richText(TESTIMONIALS_TITLE)}
      </Typography>
      <Box
        sx={{
          "--swiper-pagination-bullet-size": "16px",
          "--swiper-pagination-bullet-inactive-color": (theme) => theme.vars?.palette.text.primary ?? "#999", // opacity applied by Swiper internals
          "--swiper-pagination-color": (theme) => theme.vars?.palette.primary.main ?? "var(--mui-palette-primary-main)",
          "--swiper-pagination-bullet-horizontal-gap": "8px",
          "--swiper-pagination-bottom": "0px",
          "--swiper-navigation-sides-offset": "-20px",
        }}
      >
        <Box sx={{ display: "flex", border: "1px solid green", flexWrap: "wrap", justifyContent: "start", gap: 2 }}>
          <Chip
            key="all"
            color={filter === null ? "secondary" : "neutral"}
            onClick={() => setFilter(null)}
            label="All"
          />
          {TESTIMONIALS_DATA.keys.map((key, idx) => {
            return (
              <Chip
                key={idx}
                color={filter === idx ? "secondary" : "neutral"}
                onClick={() => setFilter(idx)}
                label={key}
              />
            );
          })}
        </Box>
        <Swiper
          key={filter}
          modules={[Autoplay, Pagination, Navigation]}
          // autoplay={{ delay: 3000, pauseOnMouseEnter: true }}
          loop
          navigation
          slidesPerView={4} // show 4 cards at once
          slidesPerGroup={4} // move/swipe 4 cards at a time
          pagination={{
            type: "bullets",
          }}
          spaceBetween={20}
          style={{ width: "100%", paddingBottom: "50px" }} // gap between slide and Pagination Element
        >
          {filteredData.map((item, idx) => (
            <SwiperSlide key={idx} style={{ display: "flex", height: "auto" }}>
              <Card
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  // gap: 2,
                  flex: 1,
                  // minHeight: tallestSlideHeight ?? "auto",
                }}
              >
                <CardMedia sx={{ bgcolor: "pink", textAlign: "center" }}>
                  <Image
                    alt="user logo"
                    src={TESTIMONIALS_DATA.url + TESTIMONIALS_DATA.covers[item.cover]}
                    width={240}
                    height={240}
                    style={{ width: 120, height: "auto" }}
                  />
                </CardMedia>
                <CardContent>
                  <Typography>{item.content}</Typography>
                </CardContent>

                <CardActions sx={{ justifyContent: "center", mt: "auto" }}>
                  <Rating value={item.star} readOnly size="large" />
                </CardActions>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
}

export default Testimonials;
function windowDimensions() {
  throw new Error("Function not implemented.");
}
