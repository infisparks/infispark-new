"use client";

import Navbar from "../components/Navbar";
import ContactFooter from "../components/ContactFooter";
import GoToTop from "../components/GoToTop";

import Link from "next/link";
import ArticleArt from "../components/ArticleArt";
import { blogPosts } from "../constants/blogData";
import { ArrowRight } from "lucide-react";

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="spark journal">
        <section className="stage block-space">
          <div className="kicker">Infispark blog</div>
          <div className="title-row">
            <h1>Engineering insights</h1>
          </div>
          <div className="articles">
            {blogPosts.map((post) => (
              <Link href={"/blog/" + post.slug} key={post.id}>
                <ArticleArt id={post.id} />
                <div>
                  <small>{post.date}</small>
                  <h2>{post.title}</h2>
                  <span className="text-action">
                    Read article <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <ContactFooter />
      <GoToTop />
    </>
  );
}
