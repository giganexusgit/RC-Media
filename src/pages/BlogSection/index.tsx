import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import { blogData } from "../../../data/blogData";
import { Link } from "react-router-dom";
const BlogSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const [page, setPage] = useState(0);

  const blogsPerPage = 3;

  const totalPages = Math.ceil(blogData.length / blogsPerPage);

  const visibleBlogs = blogData.slice(
    page * blogsPerPage,
    page * blogsPerPage + blogsPerPage,
  );

  return (
    <section className="overflow-hidden bg-[#f7f7f3] py-12 lg:py-14">
      <div className="container-x">
        {/* Header */}
        <div className="max-w-5xl">
          <div>
            <p className="eyebrow">Journal</p>

            <h2
              className="
    mt-3
    max-w-4xl
    font-display
    text-[38px]
    font-medium
    leading-[0.95]
    tracking-tight
    md:text-[48px]
    lg:text-[56px]
  "
            >
              Stories worth{" "}
              <span className="italic text-accent-deep">sharing.</span>
            </h2>

            <p
              className="
    mt-4
    max-w-3xl
    text-[14px]
    leading-6
    text-muted-foreground
  "
            >
              Thoughts, insights and behind-the-scenes stories from campaigns,
              productions and creative systems shaping modern brands.
            </p>
          </div>
        </div>

        {/* Marquee Slider */}
        {/* Blog Grid */}
        <div className="mt-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleBlogs.map((blog) => (
              <Link key={blog.id} to={`/blog/${blog.slug}`} className="group">
                {" "}
                <article
                  className="
    flex
    h-full
    flex-col
    overflow-hidden
    rounded-[24px]
    border
    border-border
    bg-background
    transition-all
    duration-500
    hover:-translate-y-1
    hover:shadow-lg
  "
                >
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="
  h-[240px]
  w-full
  object-cover
"
                    />

                    <span
                      className="
                absolute
                left-4
                top-4
                rounded-full
                bg-white/95
                px-3
                py-1.5
                text-[10px]
                uppercase
                tracking-[0.2em]
              "
                    >
                      {blog.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-4">
                    <p
                      className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-muted-foreground
              "
                    >
                      {blog.readTime}
                    </p>

                    <h3
                      className="
                mt-3
                font-display
                text-[18px] lg:text-[20px]
                leading-tight
                transition
                group-hover:text-accent-deep
              "
                    >
                      {blog.title}
                    </h3>

                    <p
                      className="
                mt-3
                line-clamp-2
                text-[14px]
                leading-7
                text-muted-foreground
              "
                    >
                      {blog.excerpt}
                    </p>

                    <div className="mt-auto border-t border-border pt-4">
                      <p className="text-sm font-medium">{blog.author}</p>

                      <p className="text-xs text-muted-foreground">
                        {blog.date}
                      </p>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              onClick={() =>
                setPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1))
              }
              className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        border
        border-border
        transition
        hover:bg-foreground
        hover:text-background
      "
            >
              ←
            </button>

            <span
              className="
        text-xs
        uppercase
        tracking-[0.2em]
        text-foreground
      "
            >
              {String(page + 1).padStart(2, "0")} /
              {String(totalPages).padStart(2, "0")}
            </span>

            <button
              onClick={() =>
                setPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1))
              }
              className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        border
        border-border
        transition
        hover:bg-foreground
        hover:text-background
      "
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
