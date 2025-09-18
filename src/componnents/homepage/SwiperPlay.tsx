"use client";
import { Navigation, Pagination, A11y, Keyboard, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Box } from "@mui/material";
import "swiper/css/grid";

function SwiperPlay() {
  return (
    <Box sx={{ bgcolor: "#999", height: 600 }}>
      <Swiper
        // install Swiper modules
        modules={[Navigation, Pagination, A11y, Keyboard, Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        autoplay
        loop
        hashNavigation
        grabCursor
        onAutoplay={() => console.log("on autoplay going")}
        onAutoplayResume={() => console.log("on autoplay resume  goes")}
        onAnimationEnd={() => console.log("on animation end ")}
        keyboard
        pagination={{
          clickable: false,
          bulletActiveClass: "fuck-yu",
          bulletClass: "suck-ass",
        }}
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log("slide change")}
      >
        <SwiperSlide
          style={{ background: "pink", height: 200, display: "flex", justifyContent: "center", alignItems: "center" }}
        >
          Slide 1
        </SwiperSlide>
        <SwiperSlide
          style={{ background: "pink", height: 50, display: "flex", justifyContent: "center", alignItems: "center" }}
        >
          Slide 2
        </SwiperSlide>
        <SwiperSlide
          style={{ background: "pink", height: 200, display: "flex", justifyContent: "center", alignItems: "center" }}
        >
          {({ isActive }) => <div>Current slide is {isActive ? "active" : "not active"}</div>}
        </SwiperSlide>
        <SwiperSlide
          style={{ background: "pink", height: 200, display: "flex", justifyContent: "center", alignItems: "center" }}
        >
          Slide 4
        </SwiperSlide>
        <SwiperSlide
          style={{ background: "pink", height: 200, display: "flex", justifyContent: "center", alignItems: "center" }}
        >
          Slide 5
        </SwiperSlide>
        <SwiperSlide
          style={{ background: "pink", height: 200, display: "flex", justifyContent: "center", alignItems: "center" }}
        >
          Slide 6
        </SwiperSlide>

        <span slot="container-start">Container Start</span>
        <span slot="container-end">Container End</span>
        <span slot="wrapper-start">Wrapper Start</span>
        <span slot="wrapper-end">Wrapper End</span>
      </Swiper>
    </Box>
  );
}
export default SwiperPlay;
