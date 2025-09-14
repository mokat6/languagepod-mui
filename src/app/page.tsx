import BottomSheetExample from "@/componnents/BottomSheetExample";
import CartSideSheet from "@/componnents/CartSideSheet";
import Banner from "@/componnents/homepage/Banner";
import { Button, Container, Divider, Stack, Typography } from "@mui/material";
import Image from "next/image";

export default function Home() {
  return (
    <Stack spacing={8} py={8}>
      {/* <Container> */}
      <Banner />
      {/* </Container> */}
    </Stack>
  );
}
