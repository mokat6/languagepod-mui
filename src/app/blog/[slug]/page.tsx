// app/blog/[slug]/page.tsx
import React from "react";
import BlogLayout from "../ManualLayout";
import { DiscountAd, NewsletterSignup, FreeLessons, FreeDownloads, PopularPosts } from "@/componnents/blog";

import Article from "@/componnents/blog/Article";

type BlogPostPageProps = {
  params: { slug: string };
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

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
      <Article slug={slug} />
    </BlogLayout>
  );
}
