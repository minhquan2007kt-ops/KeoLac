import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Sử dụng font Google Inter chuẩn hiện đại
import "./globals.css"; // Import file CSS toàn cục

// Cấu hình font chữ
const inter = Inter({ subsets: ["latin"] });

// Cấu hình SEO (Metadata) cho trang web
export const metadata: Metadata = {
  title: "Minh Quan | Software Engineer",
  description: "Portfolio cá nhân của Minh Quan - Dân công nghệ thông tin đam mê lập trình.",
  keywords: ["Minh Quan", "Portfolio", "Developer", "Web Developer", "Next.js"],
  authors: [{ name: "MinhQuanKT" }],
  icons: {
    icon: "/favicon.ico", // Bạn nhớ bỏ file icon vào thư mục public nếu muốn
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-slate-950 text-slate-200`}>
        {/* Children ở đây chính là nội dung từ page.tsx */}
        {children}
      </body>
    </html>
  );
}