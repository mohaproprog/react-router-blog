import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useOutletContext } from "react-router-dom";

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

function ReadPosts() {
  const query = useQuery();
  const searchTerm = query.get("q") || "";
  const { posts } = useOutletContext();
  const navigate = useNavigate();
  const [search, setSearch] = useState(searchTerm);

  // Filter posts based on search (if empty, show all posts)
  const filteredPosts = search
    ? posts.filter(post =>
        post.title.toLowerCase().includes(search.toLowerCase())
      )
    : posts;

  useEffect(() => {
    // Update the URL with query string when typing
    if (search) {
      navigate(`?q=${search}`, { replace: true });
    } else {
      navigate("", { replace: true });
    }
  }, [search, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">All Posts</h2>

        {/* Search Input */}
        <div className="mb-6">
          <label htmlFor="search" className="block text-gray-700 font-medium mb-2">
            Search Posts
          </label>
          <input
            type="text"
            id="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search a post"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
          />
        </div>

        {/* Posts List */}
        <ul className="space-y-3">
          {filteredPosts.length === 0 ? (
            <p className="text-gray-500">No posts found</p>
          ) : (
            filteredPosts.map((post) => (
              <li key={post.id}>
                <Link
                  to={`${post.id}`}
                  className="block w-full border border-gray-300 rounded-lg px-4 py-3 text-blue-700 font-medium hover:bg-blue-50 hover:border-blue-400 transition"
                >
                  {post.title}
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default ReadPosts;
