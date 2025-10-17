"use client"; // Required for hooks like useParams

import { useParams } from "next/navigation";
import { posts } from "../content/BlogSectionHomePage";
import Link from "next/link";

export default function BlogPost() {
  const params = useParams(); // Extract query params from URL
  const { id } = params; // id from /blogs/[id]
  const blog = posts.find((p) => p.id === Number(id));

  if (!blog) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          Blog not found
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Back link */}
      <div className="max-w-4xl mx-auto mt-15">
        <Link
          href="/blogs"
          className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
        >
          &larr; Back to Blogs
        </Link>

        {/* Blog header */}
        <div className="mt-10">
          <p className="text-base/7 font-semibold text-indigo-600 dark:text-indigo-400">
            {blog.category.title}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            {blog.title}
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
            {blog.date} &middot; by {blog.author.name}
          </p>
        </div>

        {/* Blog image */}
        <div className="mt-6 w-full rounded-lg overflow-hidden shadow-lg">
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="w-full h-80 object-cover"
          />
        </div>

        {/* Blog content */}
        <div className="prose prose-indigo dark:prose-invert mt-8 max-w-full">
          {blog.content ? (
            <div dangerouslySetInnerHTML={{ __html: blog.content }} />
          ) : (
            <p className="text-gray-600 dark:text-gray-300">
              {blog.description}
            </p>
          )}
        </div>

        {/* Author info */}
        <div className="mt-12 border-t border-gray-200 dark:border-gray-700 pt-6 flex items-center space-x-4">
          <img
            src={blog.author.imageUrl}
            alt={blog.author.name}
            className="h-12 w-12 rounded-full object-cover"
          />
          <div>
            <p className="text-gray-900 dark:text-white font-semibold">
              {blog.author.name}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {blog.author.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
