"use client";
import {
  Box,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Rating,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import { TESTIMONIALS_TITLE, TESTIMONIALS_DATA } from "@/data/testimonials";
import { richText } from "@/utilities/richText";

function Testimonials() {
  const [filter, setFilter] = useState<number | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // md = 900px by default

  const filteredData = TESTIMONIALS_DATA.data.filter((item) => {
    if (filter === null) return true;
    return item.key.includes(filter);
  });

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1400,
        alignSelf: "center",
      }}
    >
      <Typography component="h1" sx={{ typography: "h3", my: 5, textAlign: "center" }}>
        {richText(TESTIMONIALS_TITLE)}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          "--swiper-pagination-bullet-size": "16px",
          "--swiper-pagination-bullet-inactive-color": (theme) => theme.vars?.palette.text.primary ?? "#999", // opacity applied by Swiper internals
          "--swiper-pagination-color": (theme) => theme.vars?.palette.primary.main ?? "var(--mui-palette-primary-main)",
          "--swiper-pagination-bullet-horizontal-gap": "8px",
          "--swiper-pagination-bottom": "0px",
          "--swiper-navigation-sides-offset": "0px",

          ".swiper-button-next, .swiper-button-prev": (theme) => ({
            "& svg": {
              color: theme.vars?.palette.primary.main,
            },
            "&:hover svg": {
              color: theme.vars?.palette.primary.dark,
            },
          }),
        }}
      >
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 2 }}>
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
        <Box>
          <Swiper
            key={`${filter} ${isMobile}`}
            modules={[Autoplay, Pagination, Navigation, FreeMode]}
            autoplay={{ delay: 3000, pauseOnMouseEnter: true }}
            loop
            freeMode={true}
            navigation={!isMobile}
            slidesPerView={"auto"} // with "auto" <Slide width=250 works
            slidesPerGroup={4}
            // slidesPerGroupAuto
            pagination={
              !isMobile
                ? {
                    type: "bullets",
                    clickable: true,
                  }
                : false
            }
            // spaceBetween={15}
            style={{ paddingBottom: "50px" }}
          >
            {filteredData.map((item, idx) => (
              <SwiperSlide
                key={idx}
                style={{
                  display: "flex",
                  height: "auto",
                  width: 280,
                  marginLeft: 15,
                }}
              >
                <Card
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    py: 4,
                    flex: 1,
                  }}
                >
                  <CardMedia sx={{ textAlign: "center" }}>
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
    </Box>
  );
}

export default Testimonials;
