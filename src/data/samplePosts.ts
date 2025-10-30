import { Post } from "../types";

export const samplePosts: Post[] = [
  {
    id: "1",
    title: "Bước vào thế giới React 2025: Hướng dẫn cho người mới",
    author: "Nguyễn An",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    content: "React vẫn tiếp tục là một trong những thư viện frontend phổ biến nhất. Bài viết này hướng dẫn bạn những kiến thức cơ bản cần có để khởi đầu với React, từ component, state, hooks đến cấu trúc project và cách sử dụng TypeScript cùng React Router...".repeat(6),
    category: "Công nghệ",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "10 địa điểm du lịch ở Đà Nẵng bạn không thể bỏ qua",
    author: "Lê Hương",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    content: "Đà Nẵng có bãi biển đẹp, ẩm thực hấp dẫn và nhiều công trình kiến trúc ấn tượng. Trong bài này, chúng ta sẽ điểm qua những địa điểm nổi bật...".repeat(6),
    category: "Du lịch",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  },
  {
    id: "3",
    title: "Công thức phở gà gia truyền",
    author: "Phạm Bảo",
    thumbnail: "https://images.unsplash.com/photo-1543353071-0a1dd7228f2d?w=800&q=80",
    content: "Học cách nấu phở gà với nước dùng trong, bánh phở mềm và thịt gà ngọt. Công thức chi tiết kèm theo các mẹo nhỏ...".repeat(6),
    category: "Ẩm thực",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 13).toISOString(),
  },
  {
    id: "4",
    title: "Quản lý thời gian cho sinh viên năm nhất",
    author: "Trần Minh",
    thumbnail: "https://images.unsplash.com/photo-1518600506278-4e8ef466b810?w=800&q=80",
    content: "Quản lý thời gian là kỹ năng thiết yếu để cân bằng giữa học tập, hoạt động ngoại khoá và nghỉ ngơi. Dưới đây là một số lời khuyên...".repeat(6),
    category: "Đời sống",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
  },
  {
    id: "5",
    title: "Xu hướng Cloud Computing năm 2025",
    author: "Hoàng Dũng",
    thumbnail: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=800&q=80",
    content: "Cloud computing vẫn phát triển nhanh với nhiều dịch vụ mới, mô hình hybrid/multi-cloud, và tự động hoá. Bài viết này phân tích một số xu hướng chính...".repeat(6),
    category: "Công nghệ",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
  },
];
