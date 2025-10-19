import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { UserRole } from '@prisma/client';

export async function POST(request: Request) {
  try {
    const { nationalId, email, password } = await request.json();

    // 1. ตรวจสอบข้อมูลที่รับเข้ามา
    if (!nationalId || !email || !password) {
      return NextResponse.json({ message: 'กรุณากรอกข้อมูลให้ครบถ้วน' }, { status: 400 });
    }

    if (nationalId.length !== 13) {
      return NextResponse.json({ message: 'หมายเลขประจำตัวประชาชนต้องเป็น 13 หลัก' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ message: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' }, { status: 400 });
    }

    // 2. ตรวจสอบว่ามีผู้ใช้นี้ในระบบแล้วหรือยัง
    const existingUserByEmail = await prisma.user.findUnique({
      where: { email },
    });
    if (existingUserByEmail) {
      return NextResponse.json({ message: 'อีเมลนี้ถูกใช้งานแล้ว' }, { status: 409 }); // 409 Conflict
    }

    const existingUserByNationalId = await prisma.user.findUnique({
      where: { nationalId },
    });
    if (existingUserByNationalId) {
      return NextResponse.json({ message: 'หมายเลขประจำตัวประชาชนนี้ถูกใช้งานแล้ว' }, { status: 409 });
    }

    // 3. เข้ารหัสรหัสผ่าน
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. สร้างผู้ใช้ใหม่ในฐานข้อมูล
    await prisma.user.create({
      data: {
        nationalId,
        email,
        password: hashedPassword,
        role: UserRole.STUDENT, // กำหนด role เริ่มต้นเป็น STUDENT
      },
    });

    return NextResponse.json({ message: 'สมัครสมาชิกสำเร็จ!' }, { status: 201 });
  } catch (error) {
    console.error('Signup API error:', error);
    return NextResponse.json({ message: 'เกิดข้อผิดพลาดในระบบ' }, { status: 500 });
  }
}