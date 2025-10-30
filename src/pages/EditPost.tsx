import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { usePosts } from "../context/PostsContext";

const EditPostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getPostById, updatePost } = usePosts();
  const nav = useNavigate();
  const post = id ? getPostById(id) : undefined;

  if (!post) return <div style={{ maxWidth: 1100, margin: "24px auto", padding: "0 16px" }}>Bài viết không tồn tại</div>;

  const handleSubmit = (data: any) => {
    updatePost(post.id, { title: data.title, author: data.author, thumbnail: data.thumbnail || post.thumbnail, content: data.content, category: data.category });
    alert("Cập nhật thành công!");
    nav(`/posts/${post.id}`);
  };

  return (
    <main style={{ maxWidth: 1100, margin: "24px auto", padding: "0 16px" }}>
      <h2>Chỉnh sửa bài viết</h2>
      <PostForm initial={post} onCancel={() => nav(-1)} onSubmit={handleSubmit} />
    </main>
  );
};

export default EditPostPage;
