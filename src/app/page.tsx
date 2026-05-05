import Link from 'next/link';
export default function Home(){return <div><h1 className='text-2xl font-semibold'>Inv Analytics</h1><p>Dashboard privado.</p><div className='flex gap-3 mt-3'><Link href='/portfolio'>Portfolio</Link><Link href='/analysis'>Analysis</Link></div></div>}
