import React, { createContext, useContext, useEffect, useState } from "react";
import { Post } from "../types";
import { samplePosts } from "../data/samplePosts";

interface PostsContextValue {
  posts: Post[];
  createPost: (p: Omit<Post, "id" | "createdAt">) => void;
  updatePost: (id: string, p: Omit<Post, "id" | "createdAt">) => void;
  deletePost: (id: string) => void;
  getPostById: (id: string) => Post | undefined;
}

const PostsContext = createContext<PostsContextValue | undefined>(undefined);

export const PostsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const raw = localStorage.getItem("bm_posts_v1");
      if (raw) return JSON.parse(raw) as Post[];
    } catch {}
    return samplePosts;
  });

  useEffect(() => {
    localStorage.setItem("bm_posts_v1", JSON.stringify(posts));
  }, [posts]);

  const createPost = (p: Omit<Post, "id" | "createdAt">) => {
    const newPost: Post = { id: String(Date.now()), createdAt: new Date().toISOString(), ...p };
    setPosts((s) => [newPost, ...s]);
  };

  const updatePost = (id: string, p: Omit<Post, "id" | "createdAt">) => {
    setPosts((s) => s.map((x) => (x.id === id ? { ...x, ...p } : x)));
  };

  const deletePost = (id: string) => setPosts((s) => s.filter((x) => x.id !== id));

  const getPostById = (id: string) => posts.find((p) => p.id === id);

  return <PostsContext.Provider value={{ posts, createPost, updatePost, deletePost, getPostById }}>{children}</PostsContext.Provider>;
};

export const usePosts = () => {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePosts must be used within PostsProvider");
  return ctx;
};
