import Link from "next/link";
import Button from "../components/miniComponents/Button";

export default function BlogSectionHomePage({ posts }) {
  return (
    <div className="bg-white py-24 sm:py-32 dark:bg-gray-900 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            From the blog
          </h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
            Learn how to grow your business with our expert advice.
          </p>
        </div>

        {/* Posts */}
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <article
              key={post.id}
              className="flex flex-col items-start justify-between"
            >
              <div className="relative w-full">
                <img
                  alt=""
                  src={post.imageUrl}
                  className="aspect-video w-full rounded-2xl bg-gray-100 object-cover dark:bg-gray-800"
                />
              </div>
              <div className="flex max-w-xl grow flex-col justify-between">
                <div className="mt-8 flex items-center gap-x-4 text-xs">
                  <time
                    dateTime={post.datetime}
                    className="text-gray-500 dark:text-gray-400"
                  >
                    {post.date}
                  </time>
                  <a
                    href={post.category.href}
                    className="rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 dark:bg-gray-800/60 dark:text-gray-300"
                  >
                    {post.category.title}
                  </a>
                </div>
                <div className="group relative grow">
                  <h3 className="mt-3 text-lg font-semibold text-gray-900 group-hover:text-gray-600 dark:text-white">
                    <a href={post.href}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm text-gray-600 dark:text-gray-400">
                    {post.description}
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-x-4">
                  <img
                    alt=""
                    src={post.author.imageUrl}
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      <a href={post.author.href}>{post.author.name}</a>
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {post.author.role}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Button */}
        <div className="mt-10 flex justify-end">
          <Link href="/blogs">
            <Button content="Explore more blogs →" />
          </Link>
        </div>
      </div>
    </div>
  );
}
