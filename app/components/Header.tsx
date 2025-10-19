'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { LogIn, UserPlus, LayoutDashboard, LogOut } from 'lucide-react';

export default function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/">
          <span className="text-2xl font-bold text-slate-800 cursor-pointer hover:text-teal-600 transition-colors">
            Admission System
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          {status === 'authenticated' ? (
            <>
              <span className="text-gray-600 text-sm hidden sm:block">
                {session.user.email}
              </span>
              <Link href={session.user.role === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard'}>
                <span className="inline-flex items-center gap-2 bg-slate-800 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-900 transition-colors">
                  <LayoutDashboard size={18} />
                  แดชบอร์ด
                </span>
              </Link>
              <button onClick={() => signOut({ callbackUrl: '/' })} className="text-gray-500 hover:text-red-600">
                <LogOut size={22} />
              </button>
            </>
          ) : (
            <>
              <Link href="/login">
                <span className="inline-flex items-center gap-2 text-slate-600 font-semibold hover:text-teal-600 transition-colors">
                  <LogIn size={18} />
                  เข้าสู่ระบบ
                </span>
              </Link>
              <Link href="/signup">
                <span className="inline-flex items-center gap-2 bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors">
                  <UserPlus size={18} />
                  สมัครสมาชิก
                </span>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
