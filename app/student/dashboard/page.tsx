'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  User,
  FileText,
  ClipboardList,
  CheckCircle,
  AlertCircle,
  Loader,
  ArrowRight,
  Edit,
  Clock,
  Award,
  Zap,
} from 'lucide-react';
import { ApplicationStatus } from '@prisma/client';
import Link from 'next/link';

const statusInfo: Record<
  ApplicationStatus,
  { text: string; icon: React.ElementType; color: string }
> = {
  PENDING_REVIEW: { text: 'รอตรวจสอบเอกสาร', icon: Clock, color: 'text-yellow-500' },
  DOCUMENTS_SUBMITTED: { text: 'ยื่นเอกสารแล้ว', icon: FileText, color: 'text-blue-500' },
  ELIGIBLE_FOR_EXAM: { text: 'มีสิทธิ์สอบ', icon: Zap, color: 'text-cyan-500' },
  ADMISSION_ANNOUNCED: { text: 'ประกาศผลแล้ว', icon: Award, color: 'text-purple-500' },
  CONFIRMED_ADMISSION: { text: 'ยืนยันสิทธิ์แล้ว', icon: CheckCircle, color: 'text-green-500' },
  REJECTED_ADMISSION: { text: 'สละสิทธิ์', icon: AlertCircle, color: 'text-red-500' },
  WAITING_FOR_CALL: { text: 'รอเรียก (ตัวสำรอง)', icon: Clock, color: 'text-orange-500' },
  ADMISSION_COMPLETED: { text: 'การสมัครเสร็จสมบูรณ์', icon: CheckCircle, color: 'text-green-600' },
  NOT_PROCESSED: { text: 'ยังไม่ดำเนินการ', icon: AlertCircle, color: 'text-gray-500' },
};

interface Application {
  status: ApplicationStatus;
}

const ActionCard = ({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string;
  icon: React.ElementType;
  title: string;
  description: string;
}) => (
  <Link href={href}>
    <div className="group bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100 h-full flex flex-col">
      <div className="flex-shrink-0">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div className="mt-4 flex-grow">
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      <div className="mt-4">
        <span className="text-sm font-semibold text-blue-600 group-hover:text-indigo-700 flex items-center gap-2">
          ไปที่หน้า <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </div>
  </Link>
);

export default function StudentDashboardPage() {
  const { data: session, status: sessionStatus } = useSession();
  const router = useRouter();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (sessionStatus === 'unauthenticated') {
      router.push('/login');
    } else if (sessionStatus === 'authenticated' && session?.user?.role !== 'STUDENT') {
      router.push('/admin/dashboard');
    }
  }, [sessionStatus, router, session]);

  useEffect(() => {
    const fetchApplicationData = async () => {
      if (sessionStatus === 'authenticated') {
        try {
          setLoading(true);
          const response = await fetch('/api/student/status-tracking');
          if (response.ok) {
            const data = await response.json();
            setApplication(data);
          } else if (response.status === 404) {
            setApplication(null); // No application yet
          } else {
            const data = await response.json();
            setError(data.message || 'ไม่สามารถดึงข้อมูลได้');
          }
        } catch (err) {
          setError('เกิดข้อผิดพลาดในการเชื่อมต่อ');
        } finally {
          setLoading(false);
        }
      }
    };
    fetchApplicationData();
  }, [sessionStatus]);

  const currentStatus = application ? statusInfo[application.status] : null;
  const StatusIcon = currentStatus?.icon || AlertCircle;

  if (sessionStatus === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader className="inline-block animate-spin h-12 w-12 text-blue-600" />
          <p className="mt-4 text-slate-700">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            ยินดีต้อนรับ, {session?.user?.email || 'นักเรียน'}
          </h1>
          <p className="mt-2 text-slate-500">
            นี่คือแดชบอร์ดสำหรับจัดการและติดตามการสมัครเรียนของคุณ
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Status Overview */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border-l-4 border-blue-500">
            <h2 className="text-xl font-bold text-slate-800 mb-4">ภาพรวมสถานะ</h2>
            {error ? (
              <div className="flex items-center gap-3 text-red-600">
                <AlertCircle className="w-6 h-6" />
                <p>{error}</p>
              </div>
            ) : currentStatus ? (
              <div className="flex items-center gap-4">
                <StatusIcon className={`w-10 h-10 flex-shrink-0 ${currentStatus.color}`} />
                <div>
                  <p className="text-sm text-slate-500">สถานะปัจจุบัน</p>
                  <p className="text-lg font-bold text-slate-900">{currentStatus.text}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-slate-600">
                <FileText className="w-6 h-6" />
                <p>คุณยังไม่ได้เริ่มขั้นตอนการสมัคร</p>
              </div>
            )}
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ActionCard
              href="/student/profile"
              icon={User}
              title="ข้อมูลส่วนตัว"
              description="จัดการข้อมูลส่วนตัวและข้อมูลการศึกษาของคุณ"
            />
            <ActionCard
              href="/student/status"
              icon={ClipboardList}
              title="ติดตามสถานะ"
              description="ตรวจสอบความคืบหน้าการสมัครของคุณในแต่ละขั้นตอน"
            />
            <ActionCard
              href="/student/documents"
              icon={FileText}
              title="จัดการเอกสาร"
              description="อัปโหลดและตรวจสอบเอกสารที่จำเป็นสำหรับการสมัคร"
            />
          </div>
        </div>
      </div>
    </div>
  );
}