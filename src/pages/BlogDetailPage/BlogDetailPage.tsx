import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Link, Navigate, useParams } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import { blogData } from "../../../data/blogData";

const BlogDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { scrollYProgress } = useScroll();
  const [copied, setCopied] = useState(false);

  const blog = blogData.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, [slug]);

  if (!blog) {
    return <Navigate to="/404" replace />;
  }

  const currentIndex = blogData.findIndex((item) => item.id === blog.id);
  const relatedBlogs = Array.from({ length: 3 }, (_, i) => {
    return blogData[(currentIndex + i + 1) % blogData.length];
  });

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="bg-[#FAF9F5] text-neutral-900 selection:bg-primary/25">
      
      {/* READING PROGRESS BAR */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-50 h-1 bg-accent-deep origin-left"
      />

      {/* HERO SECTION - Left Aligned Title & Full-Width Span */}
      <section className="pt-24 pb-12 lg:pt-32 lg:pb-14 border-b border-neutral-200/60">
              {/* HERO */}
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl"
        >
          <span className="eyebrow">{blog.category} · {blog.author}</span>
        <h1
          className="
            mt-6
            font-display
            text-[44px]
            font-medium
            leading-[0.9]
            tracking-tight
            md:text-[72px]
          "
        >
          {blog.title}
        </h1>

          <p
            className="
              mt-8
              max-w-7xl
              text-lg
              leading-8
              text-muted-foreground
            "
          >
            {blog.excerpt}
          </p>
        </motion.div>
      

          {/* Author Details Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-between mt-8 pt-6 border-t border-neutral-200/60 max-w-5xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-neutral-300 overflow-hidden flex items-center justify-center text-neutral-700 font-medium text-base">
                {blog.author.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-sm text-neutral-900">{blog.author}</p>
                <p className="text-xs text-neutral-500">Author & Creator</p>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-300 text-xs uppercase tracking-wider text-neutral-700 hover:bg-neutral-100 transition"
            >
              {copied ? "Link Copied!" : "Share Article"}
            </button>
          </motion.div>

        </div>
      </section>

      {/* FEATURED BANNER IMAGE - Left Aligned Layout */}
      <section className="w-full px-6 md:px-12 mt-8 md:mt-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-3xl shadow-lg border border-neutral-200/65"
        >
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-[320px] sm:h-[450px] lg:h-[520px] object-cover object-left"
          />
        </motion.div>
      </section>

      {/* MAIN ARTICLE CONTENT */}
      <section className="py-14">
        <div className="max-w-3xl mx-auto px-6">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg max-w-none text-neutral-700 leading-relaxed"
          >
            {blog.content
              .trim()
              .split("\n")
              .filter((p) => p.trim())
              .map((paragraph, index) => {
                if (index === 1) {
                  return (
                    <div key={index}>
                      <blockquote className="my-8 border-l-2 border-primary pl-5 py-1 text-xl font-sans italic text-neutral-900 font-light">
                        "Every memorable campaign begins with a story worth telling—not just visuals worth seeing."
                      </blockquote>
                      <p className="mb-6 text-base sm:text-lg text-neutral-700 leading-[1.8]">
                        {paragraph}
                      </p>
                    </div>
                  );
                }

                return (
                  <p key={index} className="mb-6 text-base sm:text-lg text-neutral-700 leading-[1.8]">
                    {paragraph}
                  </p>
                );
              })}
          </motion.div>

          {/* AUTHOR BIO BOX */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-neutral-200/40 border border-neutral-200/80 flex flex-col sm:flex-row items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-neutral-300 flex-shrink-0 flex items-center justify-center text-neutral-700 font-semibold text-xl">
              {blog.author.charAt(0)}
            </div>
            <div>
              <h4 className="text-base font-medium text-neutral-900">Written by {blog.author}</h4>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                Passionate writer and expert sharing deep insights on design trends, strategy, creative expression, and modern digital branding.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* RELATED ARTICLES SECTION */}
      <section className="py-14 border-t border-neutral-200/60 bg-neutral-100/50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex justify-between items-end mb-10" data-aos="fade-up">
            <div>
              <p className="uppercase tracking-[0.3em] text-xs text-neutral-500 mb-2 font-medium">
                Keep Reading
              </p>
              <h2 className="text-3xl sm:text-4xl font-light font-display">
                Related Articles
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {relatedBlogs.map((item, index) => (
              <Link
                key={item.id}
                to={`/blog/${item.slug}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group flex flex-col bg-white rounded-3xl p-4 sm:p-5 border border-neutral-200/60 shadow-sm hover:shadow-md transition duration-300"
              >
                <div className="overflow-hidden rounded-2xl mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-52 sm:h-60 w-full object-cover object-left transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-500 mb-2">
                  <span>{item.category}</span>
                  <span>·</span>
                  <span>{item.readTime}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-normal text-neutral-900 group-hover:text-primary transition line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-600 mt-2 line-clamp-2 leading-relaxed">
                  {item.excerpt}
                </p>

                <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs uppercase tracking-wider font-medium text-neutral-900">
                  <span>Read Article</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
};

export default BlogDetailPage;