import React from "react";
import { Post } from "../types";
import { useNavigate } from "react-router-dom";

interface Props { post: Post; onDelete: (id: string) => void; }

const shortText = (t: string, n = 100) => (t.length > n ? t.slice(0, n) + "..." : t);

const PostCard: React.FC<Props> = ({ post, onDelete }) => {
  const nav = useNavigate();
  return (
    <article style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <img src={post.thumbnail} alt={post.title} style={{ height: 160, objectFit: "cover" }} onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/800x400?text=No+Image"; }} />
      <div style={{ padding: 12, display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{post.title}</h3>
        <div style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>{post.author} • {new Date(post.createdAt).toLocaleDateString()}</div>
        <p style={{ flex: 1, marginTop: 8, color: "#374151" }}>{shortText(post.content)}</p>
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          <button onClick={() => nav(`/posts/${post.id}`)} style={{ padding: "6px 10px", border: "1px solid #d1d5db", borderRadius: 6 }}>Đọc thêm</button>
          <button onClick={() => { if (confirm("Bạn có chắc muốn xóa bài viết này?")) onDelete(post.id); }} style={{ padding: "6px 10px", borderRadius: 6, background: "#fee2e2", color: "#b91c1c", border: "1px solid #fca5a5" }}>Xóa</button>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
