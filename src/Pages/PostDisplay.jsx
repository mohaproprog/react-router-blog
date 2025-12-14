import React from 'react';
import { useNavigate, useOutletContext, useParams } from "react-router-dom";

export default function PostDisplay() {
  const navigate = useNavigate();
  const { posts } = useOutletContext();
  const { postId } = useParams();

  const post = posts.find(p => p.id.toString() === postId);
  if (!post) return <p className="text-gray-500 text-center mt-20">Post not found</p>;

  const handleNext = () => {
    const nextPost = posts.find(p => p.id === post.id + 1);
    if (nextPost) navigate(`/readPosts/${nextPost.id}`);
  };

  const handlePrev = () => {
    const prevPost = posts.find(p => p.id === post.id - 1);
    if (prevPost) navigate(`/readPosts/${prevPost.id}`);
  };

  const handleBack = () => {
    navigate("/readPosts");
  };

  const isFirst = post.id === 1;
  const isLast = post.id === posts[posts.length - 1].id;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      
      <button
        onClick={handleBack}
        className="self-start mb-6 flex items-center gap-2 px-3 py-1.5 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm transition"
      >
        <span className="text-lg">←</span>
        <span>Back to Posts</span>
      </button>

      
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-lg overflow-hidden">
       
        <div className="bg-blue-50 border-b border-blue-200 px-6 py-4">
          <h1 className="text-3xl font-bold text-blue-800">{post.title}</h1>
        </div>
        <div className="px-6 py-6 bg-white border-t border-gray-200">
          <p className="text-gray-700 text-lg leading-relaxed space-y-4">
            {post.content.split("\n").map((line, idx) => (
              <span key={idx} className="block mb-4">{line}</span>
            ))}
          </p>
        </div>

        <div className="px-6 py-4 flex gap-3 bg-gray-50 border-t border-gray-200">
          {!isFirst && (
            <button
              onClick={handlePrev}
              className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm transition"
            >
              Previous
            </button>
          )}
          {!isLast && (
            <button
              onClick={handleNext}
              className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm transition"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
