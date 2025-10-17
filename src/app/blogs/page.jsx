import Link from "next/link";
import { posts } from "../../content/BlogSectionHomePage";
import PageHeading from "../../components/miniComponents/PageHeading.jsx";

export default function BlogPage() {
  // Sort posts by date (newest first)
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.datetime) - new Date(a.datetime)
  );

  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      {/* Blog cards grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Header spans full width */}
        <PageHeading title= "Our insights" mainTitle="Latest Blogs"></PageHeading>

        {/* Blog cards */}
        {sortedPosts.map((blog) => (
          <Link
            key={blog.id}
            href={`/blogs/${blog.id}`}
            className="group block relative overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 hover:shadow-lg transition-shadow"
          >
            {/* Image */}
            <div className="h-40 w-full overflow-hidden rounded-md">
              <img
                src={blog.imageUrl}
                alt={blog.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Title & Description */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {blog.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500 truncate dark:text-gray-400">
                {blog.description}
              </p>

              {/* Author & Date */}
              <div className="mt-4 flex items-center space-x-3">
                <img
                  src={blog.author.imageUrl}
                  alt={blog.author.name}
                  className="h-8 w-8 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {blog.author.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {blog.date}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
