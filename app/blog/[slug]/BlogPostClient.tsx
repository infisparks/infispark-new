"use client";

import Navbar from "@/app/components/Navbar";
import ContactFooter from "@/app/components/ContactFooter";
import GoToTop from "@/app/components/GoToTop";
import ArticleArt from "../../components/ArticleArt";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
interface BlogPost {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  author: string;
  date: string;
  image: string;
  keywords: string;
}

export default function BlogPostClient({ post }: { post: BlogPost }) {
  return (
    <>
      <Navbar />
      <main className="detail">
        <article className="stage block-space">
          <Link href="/blog" className="text-action">
            <ArrowLeft size={18} />
            All articles
          </Link>
          <h1>{post.title}</h1>
          <p>
            {post.author} · {post.date}
          </p>
          <ArticleArt id={post.id} />
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
          <a className="spark-btn" href="#contact">
            Start a project
          </a>
        </article>
      </main>
      <ContactFooter />
      <GoToTop />

      <style jsx global>{`
        .blog-content h2 {
          margin: 40px 0 20px;
          color: var(--text-main);
        }
        .blog-content h3 {
          margin: 30px 0 15px;
          color: var(--text-main);
        }
        .blog-content p {
          margin-bottom: 24px;
        }
        .blog-content ul,
        .blog-content ol {
          margin-bottom: 24px;
          padding-left: 20px;
        }
        .blog-content li {
          margin-bottom: 12px;
        }
        .blog-content strong {
          color: var(--color-primary);
        }
        @media (max-width: 640px) {
          .blog-meta-header {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 12px !important;
          }
          .blog-meta-header > div {
            gap: 12px !important;
          }
        }
      `}</style>
    </>
  );
}
