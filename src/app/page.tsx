import Banner from "@/componnents/homepage/Banner";
import ProjectData from "@/componnents/homepage/ProjectData";
import { Stack } from "@mui/material";

export default function Home() {
  return (
    <Stack spacing={8} py={8}>
      {/* <Banner /> */}
      <ProjectData />
    </Stack>
  );
}
