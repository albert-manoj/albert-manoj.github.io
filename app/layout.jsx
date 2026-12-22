import './globals.css'

export const metadata = {
  title: 'Albert Manoj | Frontend Engineer',
  description: 'Albert Manoj — frontend engineer working on enterprise Angular, TypeScript, React and data-rich applications.',
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
