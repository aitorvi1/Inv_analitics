import './globals.css';
import Link from 'next/link';
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='es'><body><div className='p-4 flex gap-4 border-b bg-white'>{['portfolio','analysis','movements','instruments','prices'].map(i=><Link key={i} href={`/${i}`}>{i}</Link>)}</div><main className='p-6'>{children}</main></body></html>}
