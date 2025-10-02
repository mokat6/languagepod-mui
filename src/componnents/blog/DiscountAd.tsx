import { Box } from "@mui/material";
import Image from "next/image";
import React from "react";

type DiscountAdProps = {
  imgUrl: string;
  width: number;
  height: number;
};

function DiscountAd({ imgUrl = "/discount_ad/square.webp", width, height }: DiscountAdProps) {
  return (
    <Box sx={{ bgcolor: "background.default", p: 3, borderRadius: 12 }}>
      <Image alt="discount ad" src={imgUrl} width={width} height={height} style={{ maxWidth: 294, height: "auto" }} />
    </Box>
  );
}

export default DiscountAd;
