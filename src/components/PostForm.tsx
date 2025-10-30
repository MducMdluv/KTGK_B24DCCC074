import React, { useEffect, useState } from "react";
import { Category, Post } from "../types";

interface Props {
  initial?: Partial<Post>;
  onCancel: () => void;
  onSubmit: (data: Omit<Post, "id" | "createdAt"> & { id?: string }) => void;
}

const categories: Category[] = ["Công nghệ", "Du lịch", "Ẩm thực", "Đời sống", "Khác"];

const PostForm: React.FC<Props> = ({ initial = {}, onCancel, onSubmit }) => {
  const [title, setTitle] = useState(initial.title ?? "");
  const [author, setAuthor] = useState(initial.author ?? "");
  const [thumbnail, setThumbnail] = useState(initial.thumbnail ?? "");
  const [content, setContent] = useState(initial.content ?? "");
  const [category, setCategory] = useState<Category>(initial.category ?? "Khác");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => { setErrors({}); }, [title, author, content]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title || title.trim().length < 10) e.title = "Tiêu đề phải ít nhất 10 ký tự";
    if (!author || author.trim().length < 3) e.author = "Tác giả phải ít nhất 3 ký tự";
    if (!content || content.trim().length < 50) e.content = "Nội dung phải ít nhất 50 ký tự";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({ title: title.trim(), author: author.trim(), thumbnail: thumbnail.trim(), content: content.trim(), category, id: initial.id });
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: "#fff", padding: 16, borderRadius: 8, border: "1px solid #e5e7eb" }}>
      <div style={{ marginBottom: 12 }}>
        <label style={{ display: "block", fontWeight: 600 }}>Tiêu đề</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        {errors.title && <div style={{ color: "#b91c1c", marginTop: 6 }}>{errors.title}</div>}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div>
          <label style={{ display: "block", fontWeight: 600 }}>Tác giả</label>
          <input value={author} onChange={(e) => setAuthor(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
          {errors.author && <div style={{ color: "#b91c1c", marginTop: 6 }}>{errors.author}</div>}
        </div>
        <div>
          <label style={{ display: "block", fontWeight: 600 }}>URL ảnh thumbnail</label>
          <input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: "block", fontWeight: 600 }}>Nội dung</label>
        <textarea rows={10} value={content} onChange={(e) => setContent(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }} />
        {errors.content && <div style={{ color: "#b91c1c", marginTop: 6 }}>{errors.content}</div>}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: "block", fontWeight: 600 }}>Thể loại</label>
        <select value={category} onChange={(e) => setCategory(e.target.value as Category)} style={{ padding: 8, borderRadius: 6, border: "1px solid #d1d5db" }}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit" style={{ padding: "8px 12px", background: "#4f46e5", color: "#fff", borderRadius: 6 }}>Đăng bài</button>
        <button type="button" onClick={onCancel} style={{ padding: "8px 12px", borderRadius: 6, border: "1px solid #d1d5db" }}>Hủy</button>
      </div>
    </form>
  );
};

export default PostForm;
