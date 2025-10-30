import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostsContext";

const PostDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getPostById, deletePost } = usePosts();
  const nav = useNavigate();
  const post = id ? getPostById(id) : undefined;

  if (!post) return <div style={{ maxWidth: 1100, margin: "24px auto", padding: "0 16px" }}>Bài viết không tồn tại.</div>;

  return (
    <main style={{ maxWidth: 1100, margin: "24px auto", padding: "0 16px" }}>
      <div style={{ marginBottom: 12 }}>
        <img src={post.thumbnail} alt={post.title} style={{ width: "100%", height: 320, objectFit: "cover", borderRadius: 8 }} onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/800x400?text=No+Image"; }} />
      </div>
      <h1>{post.title}</h1>
      <div style={{ color: "#6b7280" }}>{post.author} • {new Date(post.createdAt).toLocaleDateString()} • <i>{post.category}</i></div>
      <div style={{ marginTop: 18, whiteSpace: "pre-line" }}>{post.content}</div>

      <div style={{ marginTop: 18, display: "flex", gap: 8 }}>
        <button onClick={() => nav(-1)} style={{ padding: "8px 12px", borderRadius: 6, border: "1px solid #d1d5db" }}>Quay lại</button>
        <button onClick={() => nav(`/posts/edit/${post.id}`)} style={{ padding: "8px 12px", borderRadius: 6, border: "1px solid #d1d5db", background: "#fde68a" }}>Chỉnh sửa</button>
        <button onClick={() => { if (confirm("Bạn có chắc muốn xóa bài viết này?")) { deletePost(post.id); nav("/"); } }} style={{ padding: "8px 12px", borderRadius: 6, background: "#fee2e2", color: "#b91c1c" }}>Xóa bài viết</button>
      </div>
    </main>
  );
};

export default PostDetailPage;
