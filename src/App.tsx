import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";

const App: React.FC = () => {
  return (
    <div style={{ minHeight: "100vh", background: "#f7fafc" }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList />} />
        <Route path="/posts" element={<PostList />} />
        <Route path="/posts/create" element={<CreatePost />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/posts/edit/:id" element={<EditPost />} />
        <Route path="*" element={<div style={{ maxWidth: 1100, margin: "24px auto", padding: "0 16px" }}>Trang không tìm thấy</div>} />
      </Routes>
    </div>
  );
};

export default App;
