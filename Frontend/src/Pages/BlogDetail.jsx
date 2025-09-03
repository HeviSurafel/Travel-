import React from "react";
import { FaCalendarAlt, FaUser, FaComment, FaHeart, FaShare, FaBookmark, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import image1 from "../assets/image_2025-07-30_10-25-34.png";
import image2 from "../assets/image_2025-07-30_10-25-17.png";
import image3 from "../assets/image_2025-07-30_10-25-02.png";

const BlogDetail = () => {
  const blog = {
    id: 1,
    title: "Exploring the Beauty of Bali",
    content: `
      <p class="mb-4">Bali, the Island of the Gods, is a tropical paradise that offers something for every traveler. From its breathtaking beaches to vibrant culture and scenic rice terraces, Bali should be at the top of your travel list.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">Why Bali Stands Out</h2>
      <p class="mb-4">What makes Bali truly special is its unique blend of natural beauty and rich cultural heritage. The island is home to over 20,000 temples, each with its own fascinating history and architecture.</p>
      
      <img src="${image2}" alt="Bali Temple" class="w-full h-auto rounded-xl my-6 shadow-md" />
      
      <h2 class="text-2xl font-bold mt-8 mb-4">Top Experiences in Bali</h2>
      <ul class="list-disc pl-6 mb-6 space-y-2">
        <li><strong>Ubud's Sacred Monkey Forest:</strong> Walk among hundreds of playful macaques in this lush jungle sanctuary.</li>
        <li><strong>Tanah Lot Temple:</strong> Visit this iconic sea temple at sunset for breathtaking views.</li>
        <li><strong>Tegallalang Rice Terraces:</strong> Explore these stunning emerald-green rice paddies.</li>
        <li><strong>Mount Batur Sunrise Trek:</strong> Hike this active volcano for a spectacular sunrise view.</li>
        <li><strong>Nusa Penida Island:</strong> Discover pristine beaches and dramatic cliffs.</li>
      </ul>
      
      <blockquote class="border-l-4 border-blue-500 pl-4 italic my-6 text-gray-700">
        "Bali is more than just a destination; it's a mood, it's magical, it's a tropical state of mind."
      </blockquote>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">Cultural Highlights</h2>
      <p class="mb-4">Balinese culture is deeply spiritual and artistic. Don't miss traditional dance performances like the Kecak Fire Dance or Barong Dance. The local cuisine is equally fascinating - try babi guling (suckling pig) or bebek betutu (spiced duck).</p>
    `,
    category: "Travel",
    author: {
      name: "Sarah Johnson",
      bio: "Travel writer and photographer with 10 years of experience exploring Southeast Asia. Sarah has visited Bali over 15 times and considers it her second home.",
      avatar: image3,
      social: {
        twitter: "@sarahwanders",
        instagram: "@sarahwanders"
      }
    },
    date: "July 10, 2025",
    image: image1,
    readTime: "8 min read",
    likes: 124,
    comments: [
      {
        id: 1,
        name: "Michael Chen",
        avatar: image2,
        date: "July 12, 2025",
        text: "Great article! I visited Bali last year and this brought back wonderful memories. The sunrise at Mount Batur was definitely the highlight of my trip.",
        replies: [
          {
            id: 1,
            name: "Sarah Johnson",
            avatar: image3,
            date: "July 12, 2025",
            text: "Thanks Michael! The Mount Batur trek is truly unforgettable. Did you get to try the local coffee plantations on your way back?"
          }
        ]
      },
      {
        id: 2,
        name: "Priya Patel",
        avatar: image1,
        date: "July 15, 2025",
        text: "Planning my honeymoon to Bali next month. This guide is super helpful! Any recommendations for romantic dinners by the beach?"
      }
    ]
  };

  const relatedBlogs = [
    {
      id: 2,
      title: "Hidden Gems of Ubud",
      category: "Travel",
      date: "July 18, 2025",
      image: image2,
      readTime: "6 min read"
    },
    {
      id: 3,
      title: "Balinese Cuisine: A Food Lover's Guide",
      category: "Food",
      date: "July 22, 2025",
      image: image3,
      readTime: "5 min read"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gray-800 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <div className="text-sm uppercase tracking-wider text-blue-300 mb-2">{blog.category}</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{blog.title}</h1>
          <div className="flex items-center justify-center gap-4 text-sm">
            <span className="flex items-center gap-1"><FaUser /> {blog.author.name}</span>
            <span className="flex items-center gap-1"><FaCalendarAlt /> {blog.date}</span>
            <span>{blog.readTime}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Blog Content */}
          <div className="lg:w-2/3">
            {/* Featured Image */}
            <div className="rounded-xl overflow-hidden mb-8 shadow-lg">
              <img src={blog.image} alt={blog.title} className="w-full h-auto" />
            </div>

            {/* Blog Body */}
            <article className="prose max-w-none" dangerouslySetInnerHTML={{ __html: blog.content }}></article>

            {/* Tags & Share */}
            <div className="flex flex-wrap items-center justify-between gap-4 mt-12 pt-8 border-t border-gray-200">
              <div className="flex gap-2">
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">Travel</span>
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">Adventure</span>
                <span className="bg-amber-100 text-amber-600 px-3 py-1 rounded-full text-sm">Culture</span>
              </div>
              <div className="flex gap-3 text-gray-500">
                <button className="p-2 rounded-full hover:bg-gray-100 transition" title="Share on Facebook">
                  <FaFacebook className="text-blue-600" />
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 transition" title="Share on Twitter">
                  <FaTwitter className="text-blue-400" />
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 transition" title="Share on LinkedIn">
                  <FaLinkedin className="text-blue-700" />
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 transition" title="Bookmark">
                  <FaBookmark />
                </button>
              </div>
            </div>

            {/* Author Bio */}
            <div className="bg-white p-6 rounded-xl shadow-sm mt-12">
              <div className="flex items-center gap-4">
                <img src={blog.author.avatar} alt={blog.author.name} className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <h3 className="text-xl font-bold">{blog.author.name}</h3>
                  <p className="text-gray-600 text-sm">{blog.author.bio}</p>
                  <div className="flex gap-2 mt-2">
                    <a href="#" className="text-blue-500 text-sm">@{blog.author.social.twitter}</a>
                    <a href="#" className="text-blue-500 text-sm">@{blog.author.social.instagram}</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <FaComment className="text-blue-500" /> {blog.comments.length} Comments
              </h3>

              {blog.comments.map(comment => (
                <div key={comment.id} className="mb-6 pl-4 border-l-2 border-blue-100">
                  <div className="flex items-center gap-3 mb-2">
                    <img src={comment.avatar} alt={comment.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold">{comment.name}</h4>
                      <p className="text-gray-500 text-sm">{comment.date}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3">{comment.text}</p>
                  <button className="text-blue-500 text-sm font-medium">Reply</button>

                  {/* Replies */}
                  {comment.replies && comment.replies.map(reply => (
                    <div key={reply.id} className="ml-8 mt-4 pl-4 border-l-2 border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                        <img src={reply.avatar} alt={reply.name} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <h4 className="font-bold text-sm">{reply.name}</h4>
                          <p className="text-gray-500 text-xs">{reply.date}</p>
                        </div>
                      </div>
                      <p className="text-gray-700 text-sm mb-3">{reply.text}</p>
                    </div>
                  ))}
                </div>
              ))}

              {/* Comment Form */}
              <div className="mt-10 bg-white p-6 rounded-xl shadow-sm">
                <h4 className="text-xl font-bold mb-4">Leave a Comment</h4>
                <form>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input type="text" placeholder="Your Name" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <input type="email" placeholder="Your Email" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <textarea placeholder="Your Comment" rows="4" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"></textarea>
                  <button type="submit" className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">Post Comment</button>
                </form>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 space-y-8">
            {/* About Widget */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-4">About The Author</h3>
              <div className="flex items-center gap-4">
                <img src={blog.author.avatar} alt={blog.author.name} className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold">{blog.author.name}</h4>
                  <p className="text-gray-600 text-sm">{blog.author.bio.split('.').slice(0, 2).join('.')}.</p>
                </div>
              </div>
            </div>

            {/* Related Posts */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-4">Related Posts</h3>
              <div className="space-y-4">
                {relatedBlogs.map(post => (
                  <div key={post.id} className="flex gap-3 group">
                    <img src={post.image} alt={post.title} className="w-20 h-20 object-cover rounded-lg" />
                    <div>
                      <h4 className="font-bold group-hover:text-blue-600 transition">{post.title}</h4>
                      <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                        <FaCalendarAlt className="text-xs" />
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {['Travel', 'Bali', 'Adventure', 'Culture', 'Food', 'Photography', 'Beaches', 'Asia'].map(tag => (
                  <a key={tag} href="#" className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-blue-100 hover:text-blue-600 transition">
                    {tag}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;