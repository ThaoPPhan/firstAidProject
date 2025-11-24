import "./globals.css";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "First Aid at Work",
  description: "St John Ambulance Page Clone",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        {/* TOP BAR */}
        <div className="bg-gray-900 text-white text-sm flex justify-end gap-6 px-6 py-2">
          <Link href="#" className="hover:underline">Đăng ký / Đăng nhập</Link>
          <Link href="#" className="hover:underline">Giỏ hàng</Link>
          <Link href="#" className="hover:underline">Tìm kiếm</Link>
        </div>

        {/* MAIN NAV */}
        <header className="bg-white border-b shadow-sm px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image src="/logo.png" width={100} height={100} alt="Logo" />
            <span className="text-xl font-bold text-gray-900">
              FAS Angel<br /> 
              <span className="text-sm font-bold text-gray-800">
              Học viện sơ cứu
              </span>
            </span>
          </div>

          <nav className="flex items-center gap-8 text-sm font-bold">
            <Link href="#" className="nav-link">Các khóa học sơ cứu</Link>
            <Link href="#" className="nav-link">Lời khuyên chuyên gia</Link>
            <Link href="#" className="nav-link">Bộ kit & dụng cụ sơ cứu</Link>
            <Link href="#" className="nav-link">Tham gia cùng FAS Angel</Link>
            <span className="text-gray-400">|</span>
            <Link href="#" className="nav-link">Về chúng tôi</Link>

            <Link
              href="#"
              className="bg-yellow-300 hover:bg-yellow-400 px-5 py-2 rounded font-semibold"
            >
              Đóng góp
            </Link>
          </nav>
        </header>

        {/* BREADCRUMB */}
        <div className="border-b py-3 px-10 breadcrumb">
          <span>Home</span>
          <span>Book a course</span>
          <span>Workplace courses - First aid</span>
          <span>First Aid at Work</span>
        </div>

        <main>{children}</main>
      </body>
    </html>
  );
}
