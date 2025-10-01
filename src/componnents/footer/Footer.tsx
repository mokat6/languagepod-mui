import { Box, Container, Link, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import { FOOTER_ABOUT_US, FOOTER_ALL_RIGHTS, FOOTER_DISCOVER, FOOTER_NEWSLETTER_TEXT } from "@/data/footer";
import NextLink from "next/link";
import Subscribe from "./Subscribe";
import { richText } from "@/utilities/richText";

type midSectionProps = {
  header: string;
  data: {
    label: string;
    url: string;
  }[];
};

function Footer() {
  const midSection = ({ header, data }: midSectionProps) => (
    <Box sx={{ flex: 1 }}>
      <Typography sx={{ fontWeight: 600, mb: 4 }}>{header}</Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "row", md: "column" },
          gap: 2,
          flexWrap: "wrap",
          alignItems: "start",
        }}
      >
        {data.map((item, idx) => (
          <Link href={item.url} key={idx} component={NextLink} sx={{ color: "text.secondary" }}>
            {item.label}
          </Link>
        ))}
      </Box>
    </Box>
  );

  return (
    <Box component="footer" sx={{ py: 5 }}>
      <Container>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-around",
            maxWidth: { xs: 400, md: "none" },
            gap: 6,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
            <Image src="/logo@2x.webp" alt="logo" width={120} height={120} style={{ width: 60, height: "auto" }} />
            <Typography sx={{ color: "text.secondary" }}>{richText(FOOTER_ALL_RIGHTS)}</Typography>
          </Box>

          {midSection({ header: "Discover", data: FOOTER_DISCOVER })}
          {midSection({ header: "About us", data: FOOTER_ABOUT_US })}

          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontWeight: 600, mb: 4 }}>Newsletter</Typography>
            <Typography sx={{ color: "text.secondary", mb: 4 }}>{FOOTER_NEWSLETTER_TEXT}</Typography>
            <Subscribe />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
