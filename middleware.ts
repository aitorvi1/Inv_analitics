import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
export function middleware(req: NextRequest){
  const open = ['/api/prices/sync'];
  if(req.nextUrl.pathname.startsWith('/api') && !open.includes(req.nextUrl.pathname)){
    const key = req.headers.get('x-app-key');
    if(process.env.AUTH_SECRET && key !== process.env.AUTH_SECRET) return NextResponse.json({error:'Unauthorized'},{status:401});
  }
  return NextResponse.next();
}
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
