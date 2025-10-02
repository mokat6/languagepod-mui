// app/blog/[slug]/page.tsx
"use client";
import React, { useEffect } from "react";
import { Typography, Box } from "@mui/material";
import BlogLayout from "../ManualLayout";
import DiscountAd from "@/componnents/blog/DiscountAd";
import NewsletterSignup from "@/componnents/blog/NewsletterSignup";
import FreeLessons from "@/componnents/blog/FreeLessons";
import FreeDownloads from "@/componnents/blog/FreeDownloads";
import PopularPosts from "@/componnents/blog/PopularPosts";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const sidebarItems = (
    <>
      <DiscountAd height={1046} width={588} imgUrl="/discount_ad/tall.webp" />
      <NewsletterSignup textMessage="Like this article? Signup for email notifications of new blog posts, sales and other helpful Chinese learning tips!" />
      <FreeLessons />
      <FreeDownloads />
      <PopularPosts />
    </>
  );

  return (
    <BlogLayout sidebarItems={sidebarItems}>
      <Typography variant="h3" gutterBottom>
        Blog Post: {params.slug}
      </Typography>
      <Typography>This is the content of the post.</Typography>
    </BlogLayout>
  );
}
