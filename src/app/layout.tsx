import "bootstrap/dist/css/bootstrap.min.css"; // これを追加
import "./globals.css";

export const metadata = {
  title: "Fishing App",
  description: "釣果予測アプリ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-light">{children}</body>
    </html>
  );
}