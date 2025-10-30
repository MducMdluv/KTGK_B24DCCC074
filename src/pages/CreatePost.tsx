import React from "react";
import PostForm from "../components/PostForm";
import { usePosts } from "../context/PostsContext";
import { useNavigate } from "react-router-dom";

const CreatePostPage: React.FC = () => {
  const { createPost } = usePosts();
  const nav = useNavigate();

  const handleSubmit = (data: any) => {
    createPost({ title: data.title, author: data.author, thumbnail: data.thumbnail || "https://via.placeholder.com/800x400?text=No+Image", content: data.content, category: data.category });
    alert("Đăng bài thành công!");
    nav("/");
  };

  return (
    <main style={{ maxWidth: 1100, margin: "24px auto", padding: "0 16px" }}>
      <h2>Tạo bài viết mới</h2>
      <PostForm onCancel={() => nav(-1)} onSubmit={handleSubmit} />
    </main>
  );
};

export default CreatePostPage;
