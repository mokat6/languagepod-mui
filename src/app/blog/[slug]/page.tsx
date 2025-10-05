// app/blog/[slug]/page.tsx
import React from "react";
import BlogLayout from "../ManualLayout";
import { DiscountAd, NewsletterSignup, FreeLessons, FreeDownloads, PopularPosts } from "@/componnents/blog";

import Article from "@/componnents/blog/Article";

type BlogPostPageProps = {
  params: { slug: string };
};

// export async function generateStaticParams() {
//   // Example: load your list of blog posts (from filesystem, CMS, etc.)
//   const slugs = ["25-common-chinese-idioms-part-1", "post-2", "post-3"];

//   return slugs.map((slug) => ({
//     slug,
//   }));
// }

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
