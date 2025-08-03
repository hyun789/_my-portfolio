import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: '포트폴리오 | 개발자 이름',
  description: '풀스택 개발자 포트폴리오',
  robots: 'noindex, nofollow', // 이 줄만 추가
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
