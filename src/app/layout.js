import './globals.css'
//import {GoogleAnalytics } from '@next/third-parties/google'
import { Inter } from 'next/font/google';
// <GoogleAnalytics gaId='G-8H08YHF909' />
const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Munzir Hossain – Full-Stack Developer & Growth Strategist',
  description: 'Explore Munzir Hossain’s portfolio showcasing high-performance web & mobile apps built with MERN stack, AI,Cyber Security and DevOps.',
  keywords: ['Munzir Hossain', 'Full-Stack Developer', 'MERN Developer', 'ReactJS', 'NextJS', 'Portfolio', 'Web Developer', 'App Developer','shopify developer','wordpress developer','ecommerce developer','digital marketer','growth strategist','data-driven marketing','docker','devops','devops engineer','ai developer', 'ai integration','cyber security','cyber security expert','pentest','ethical hacker', 'freelancer','freelance developer','remote developer','remote work','software engineer','software developer'],
  authors: [{ name: 'Munzir Hossain', url: 'https://munzir-info.web.app' }],
  creator: 'Munzir Hossain',
  openGraph: {
    title: 'Munzir Hossain – Full-Stack Developer & Growth Strategist',
    description: 'Discover Munzir’s portfolio of 25+ projects in web, mobile, and AI development.',
    url: 'https://munzir-info.web.app/',
    siteName: 'Munzir Portfolio',
    images: [
      {
        url: 'https://munzir-info.web.app/images/hero.png',
        width: 600,
        height: 600,
        alt: 'Munzir Hossain Portfolio Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Munzir Hossain – Full-Stack Developer',
    description: 'Check out Munzir’s portfolio and growth-focused development services.',
    images: ['https://munzir-info.web.app/images/aboutus.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
     
    </html>
  )
}