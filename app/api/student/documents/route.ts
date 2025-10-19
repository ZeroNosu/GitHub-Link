import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { DocumentType } from '@prisma/client';
import fs from 'fs/promises';
import path from 'path';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || session.user.role !== 'STUDENT') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;
    const formData = await request.formData();
    const documentEntries = Array.from(formData.entries());

    if (documentEntries.length === 0) {
      return NextResponse.json({ message: 'No documents uploaded' }, { status: 400 });
    }

    // หา หรือสร้าง application ใหม่
    let application = await prisma.application.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    if (!application) {
      application = await prisma.application.create({
        data: {
          userId,
          status: 'DOCUMENTS_SUBMITTED',
        },
      });
    } else if (application.status === 'PENDING_REVIEW') {
      await prisma.application.update({
        where: { id: application.id },
        data: { status: 'DOCUMENTS_SUBMITTED' },
      });
    }

    // 🧩 เตรียม path upload (ใน public)
    const baseUploadDir = path.join(process.cwd(), 'public', 'uploads', userId);
    await fs.mkdir(baseUploadDir, { recursive: true });

    // สร้างไฟล์ + บันทึกข้อมูลใน DB
    const documentCreations = await Promise.all(
      documentEntries.map(async ([key, value]) => {
        const documentType = key as DocumentType;
        const file = value as File;

        const folderPath = path.join(baseUploadDir, documentType);
        await fs.mkdir(folderPath, { recursive: true });

        const filePath = path.join(folderPath, file.name);
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // ✨ เขียนไฟล์จริงใน public/uploads
        await fs.writeFile(filePath, buffer);

        // path สำหรับ frontend เรียกดู
        const publicPath = `/uploads/${userId}/${documentType}/${file.name}`;

        return prisma.document.create({
          data: {
            applicationId: application.id,
            documentType: documentType,
            filePath: publicPath,
          },
        });
      })
    );

    return NextResponse.json({ 
      message: 'Documents uploaded successfully', 
      documents: documentCreations 
    }, { status: 201 });

  } catch (error) {
    console.error('Document upload error:', error);
    return NextResponse.json({ message: 'Something went wrong' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || session.user.role !== 'STUDENT') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;

    const documents = await prisma.document.findMany({
      where: {
        application: { userId },
      },
      orderBy: {
        uploadedAt: 'desc',
      },
    });

    return NextResponse.json(documents, { status: 200 });
  } catch (error) {
    console.error('Get documents error:', error);
    return NextResponse.json({ message: 'Something went wrong' }, { status: 500 });
  }
}
