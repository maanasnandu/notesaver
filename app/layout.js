import Head from './head'
import './fanta.css'
import './globals.css'
export const metadata = {
  title: 'Note-ly',
  description: 'Easy Breezy Note Saver'
}

export default function RootLayout ({ children }) {
  return (
    <html lang='en'>
      <Head />
      <body>
        <div id='app'>{children}</div>
        <div id='portal'></div>
      </body>
    </html>
  )
}
