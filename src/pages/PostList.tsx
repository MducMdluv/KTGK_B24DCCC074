import React, { useState } from "react";
import { usePosts } from "../context/PostsContext";
import PostCard from "../components/PostCard";
import { Link } from "react-router-dom";

const PostListPage: React.FC = () => {
  const { posts, deletePost } = usePosts();
  const [filter, setFilter] = useState("");

  const filtered = posts.filter((p) => p.title.toLowerCase().includes(filter.toLowerCase().trim()));

  return (
    <main style={{ maxWidth: 1100, margin: "24px auto", padding: "0 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div>
          <h1 style={{ margin: 0 }}>Danh sách bài viết</h1>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Tổng: {posts.length} bài viết</div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input placeholder="Tìm theo tiêu đề..." value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
          <Link to="/posts/create" style={{ padding: "8px 12px", background: "#4f46e5", color: "#fff", borderRadius: 8, textDecoration: "none" }}>Viết bài mới</Link>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", color: "#6b7280", padding: 40 }}>Không tìm thấy bài viết nào.</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
          {filtered.map((p) => <PostCard key={p.id} post={p} onDelete={deletePost} />)}
        </div>
      )}
    </main>
  );
};

export default PostListPage;
