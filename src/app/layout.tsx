import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'スキルシート作成',
  description: 'SES面談用スキルシート作成ツール',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
