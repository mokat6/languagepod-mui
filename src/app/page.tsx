import Banner from "@/componnents/homepage/Banner";
import Competition from "@/componnents/homepage/Competition";
import HowItWork from "@/componnents/homepage/HowItWork";
import LearnResults from "@/componnents/homepage/LearnResults";
import ProjectData from "@/componnents/homepage/ProjectData";
import SwiperPlay from "@/componnents/homepage/SwiperPlay";
import Testimonials from "@/componnents/homepage/Testimonials";
import WhyYoyo from "@/componnents/homepage/WhyYoyo";
import { Stack } from "@mui/material";

export default function Home() {
  return (
    <>
      <Stack spacing={8} py={8}>
        {/* <Banner /> */}
        {/* <ProjectData /> */}
        {/* <WhyYoyo /> */}
        {/* <HowItWork /> */}
        {/* <LearnResults /> */}
        {/* <Competition /> */}
        <Testimonials />
      </Stack>
      {/* <SwiperPlay /> */}
    </>
  );
}
