import Layout from './components/Layout';
import Link from 'next/link';
import { FileText, BarChart2, Bell, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-6 py-24 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            ระบบรับสมัครนักเรียนออนไลน์
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            ก้าวแรกสู่อนาคตที่สดใส เริ่มต้นเส้นทางการศึกษาของคุณกับเราได้ง่ายๆ ผ่านระบบออนไลน์ที่ทันสมัยและปลอดภัย
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/signup">
              <span className="w-full sm:w-auto inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-blue-50 transition-transform transform hover:scale-105 shadow-lg">
                สมัครเรียนเลย
              </span>
            </Link>
            <Link href="/login">
              <span className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-white font-semibold py-3 px-8 rounded-full text-lg hover:bg-white/10 transition-colors">
                เข้าสู่ระบบ <ArrowRight size={20} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              ทำไมต้องเลือกเรา?
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              เราได้ออกแบบระบบที่ใช้งานง่ายและครบวงจรเพื่ออำนวยความสะดวกให้แก่นักเรียนและผู้ปกครองในทุกขั้นตอน
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
              <div className="inline-block bg-blue-100 text-blue-600 p-4 rounded-full mb-4">
                <FileText size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">สมัครเรียนออนไลน์</h3>
              <p className="text-gray-600">
                กรอกใบสมัครและส่งเอกสารผ่านระบบออนไลน์ได้ทุกที่ทุกเวลา
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
              <div className="inline-block bg-indigo-100 text-indigo-600 p-4 rounded-full mb-4">
                <BarChart2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">ติดตามสถานะ Real-time</h3>
              <p className="text-gray-600">
                ตรวจสอบสถานะการสมัคร, ผลการสอบ, และผลการคัดเลือกได้ทันที
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
              <div className="inline-block bg-purple-100 text-purple-600 p-4 rounded-full mb-4">
                <Bell size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">รับการแจ้งเตือน</h3>
              <p className="text-gray-600">
                ไม่พลาดทุกข่าวสารสำคัญ ด้วยระบบแจ้งเตือนประกาศและกำหนดการต่างๆ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-white">
        <div className="container mx-auto px-6 py-20">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl text-white p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">พร้อมที่จะเริ่มต้นแล้วหรือยัง?</h2>
            <p className="max-w-xl mx-auto mb-8">
              เข้าร่วมเป็นส่วนหนึ่งกับเราและสร้างอนาคตทางการศึกษาของคุณได้แล้ววันนี้
            </p>
            <Link href="/signup">
              <span className="inline-block bg-white text-blue-600 font-bold py-3 px-10 rounded-full text-lg hover:bg-blue-50 transition-transform transform hover:scale-105 shadow-lg">
                สร้างบัญชีผู้ใช้
              </span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}