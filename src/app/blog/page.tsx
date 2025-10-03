import { Box, Typography } from "@mui/material";
import BlogLayout from "./ManualLayout";
import DiscountAd from "@/componnents/blog/DiscountAd";
import NewsletterSignup from "@/componnents/blog/NewsletterSignup";
import PopularPosts from "@/componnents/blog/PopularPosts";
// import BlogCardList from "@/components/BlogCardList";
import { BLOG_TITLE, BLOG_SUBTITLE } from "@/data/blog";
import { richText } from "@/utilities/richText";
import Link from "next/link";

export default function BlogPage() {
  const sidebarItems = (
    <>
      <DiscountAd height={588} width={588} imgUrl="/discount_ad/square.webp" />
      <NewsletterSignup textMessage="We love sharing tips, resources and stories to help Chinese language learners just like you. Subscribe and learn with us!" />
      <PopularPosts />
    </>
  );

  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, mt: 4 }}>
        <Typography component="h1" sx={{ typography: "h3" }}>
          {richText(BLOG_TITLE)}
        </Typography>
        <Typography sx={{ maxWidth: 700, textAlign: "center" }}>{BLOG_SUBTITLE}</Typography>
      </Box>
      <BlogLayout sidebarItems={sidebarItems}>
        <Typography variant="h3" align="center" gutterBottom>
          Blog
        </Typography>
        <Link href="/blog/25-common-chinese-idioms-part-1">First article click hurr</Link>
        {`<BlogCardList />`}
      </BlogLayout>
    </>
  );
}
