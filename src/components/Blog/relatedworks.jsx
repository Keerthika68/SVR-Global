import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    category: 'UI/UX Design',
    date: 'July 4, 2023',
    title: 'Tech Conference Make Your Workforce A Security',
    image: '/image/blog1.jpg',
  },
  {
    id: 2,
    category: 'Technology',
    date: 'July 4, 2023',
    title: 'You Must Try 20 Secret Of Digital Web Transform',
    image: '/image/blog2.jpg',
  },
];

export default function RelatedBlogs() {
  return (
    <div className="bg-gray-100 py-10 px-4 md:px-10">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8">Related Blogs</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {blogPosts.map((post) => (
          // ✅ Outer wrapper to contain card + arrow
          <div key={post.id} className="flex flex-col items-start gap-4">
            {/* Blog card */}
            <div className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition duration-200 w-full">
              <img
                src={post.image}
                alt={post.title}
                className="rounded-lg w-full h-56 object-cover bg-transparent"
              />
              <div className="mt-4 text-sm text-gray-600 flex gap-2">
                <span>{post.category}</span>
                <span>•</span>
                <span>{post.date}</span>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mt-2 text-gray-900">
                {post.title}
              </h3>
            </div>

            {/* Arrow placed below card, not inside */}
            <button className="w-12 h-12 rounded-full bg-greeny mt-6 flex items-center justify-center hover:bg-greeny transition">
              <ArrowRight className="text-black" size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
