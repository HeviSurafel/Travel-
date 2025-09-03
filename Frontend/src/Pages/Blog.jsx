import React from "react";
import image1 from "../assets/image_2025-07-30_10-25-34.png";
import image2 from "../assets/image_2025-07-30_10-25-17.png";
import image3 from "../assets/image_2025-07-30_10-25-02.png";
import { Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "Exploring the Beauty of Bali",
    content:
      "Bali offers breathtaking beaches, vibrant culture, and scenic rice terraces. Here's why it should be on your travel list.",
    category: "Travel",
    author: "Sarah Johnson",
    date: "July 10, 2025",
    image: image1,
  },
  {
    id: 2,
    title: "Mastering React Hooks",
    content:
      "React hooks simplify state management and lifecycle methods. Learn how to use useState and useEffect effectively.",
    category: "Technology",
    author: "David Lee",
    date: "July 15, 2025",
    image: image2,
  },
  {
    id: 3,
    title: "Healthy Eating: Tips for a Balanced Diet",
    content:
      "A balanced diet helps improve health and energy levels. Here are some simple tips to maintain it.",
    category: "Health",
    author: "Emma Brown",
    date: "July 20, 2025",
    image: image3,
  },
];

function Blog() {
  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div
        className="relative h-[350px] bg-cover bg-center flex items-center justify-center text-center text-white"
        style={{ backgroundImage: `url(${image1})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
            Latest Blogs
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200">
            Stay updated with our latest articles, tips, and news from various industries.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 md:px-20 py-16 grid md:grid-cols-3 gap-10">
        {/* Blog Cards */}
        <div className="md:col-span-2 grid md:grid-cols-2 gap-8">
          {blogs.map((blog) => (
            <Link to={`/blog/detail/${blog.id}`}>
            <div
              key={blog.id}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-52 object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="p-6">
                <span className="text-sm text-blue-600 font-semibold uppercase tracking-wide">
                  {blog.category}
                </span>
                <h3 className="text-xl font-bold mt-2 hover:text-blue-700 transition">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mt-3">
                  {blog.content.slice(0, 100)}...
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  By {blog.author} • {blog.date}
                </p>
              </div>
            </div>
            </Link>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-10">
          {/* Categories */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold mb-5 text-gray-800 border-b pb-3">
              Browse by Category
            </h3>
            <ul className="space-y-3">
              {[...new Set(blogs.map((b) => b.category))].map((category, index) => (
                <li
                  key={index}
                  className="text-lg underline text-gray-700 hover:text-blue-600 cursor-pointer transition"
                >
                   {category}
                </li>
              ))}
            </ul>
          </div>

          {/* Related Blogs */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold mb-5">Related Blogs</h3>
            <div className="flex flex-col gap-4">
              {blogs.slice(0, 2).map((related) => (
                <div
                  key={related.id}
                  className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition"
                >
                  <img
                    src={related.image}
                    alt={related.title}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div>
                    <h4 className="font-semibold hover:text-blue-600 transition">
                      {related.title}
                    </h4>
                    <span className="text-sm text-gray-500">
                      {related.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blog;
