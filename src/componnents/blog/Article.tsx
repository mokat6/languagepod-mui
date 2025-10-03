"use client";
import matter from "gray-matter";
import { marked } from "marked";
import React, { useEffect, useState } from "react";

type ArticleProps = {
  slug: string;
};
type Meta = {
  title?: string; // optional if sometimes missing
  [key: string]: string | undefined; // other frontmatter fields
};

function Article({ slug }: ArticleProps) {
  const [html, setHtml] = useState("");
  const [meta, setMeta] = useState<Meta>({});

  const url = `/blog/${slug}.md`;
  useEffect(() => {
    const fetchMarkdown = async () => {
      const res = await fetch(url);
      const text = await res.text();
      const { data, content } = matter(text);
      setMeta(data);

      const htmlContent = await marked.parse(content); // use .parse() if marked is async
      setHtml(htmlContent);
    };

    fetchMarkdown();
  }, [url]);

  return (
    <article>
      <h1>{meta.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}

export default Article;
