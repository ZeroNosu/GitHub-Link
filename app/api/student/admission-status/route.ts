// 📁 app/api/student/admission-status/route.ts

import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { ApplicationStatus, DocumentType as PrismaDocumentType } from '@prisma/client';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'STUDENT') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const admissionResult = await prisma.admissionResult.findFirst({
      where: { application: { userId: session.user.id } },
      include: {
        application: { select: { status: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!admissionResult) {
      return NextResponse.json({ message: 'Admission result not found' }, { status: 404 });
    }

    return NextResponse.json(admissionResult, { status: 200 });
  } catch (error) {
    console.error('Get admission status error:', error);
    return NextResponse.json({ message: 'Something went wrong' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'STUDENT') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;
    const formData = await request.formData();
    const applicationId = formData.get('applicationId') as string | null;
    const confirmAdmission = formData.get('confirmAdmission') === 'true';

    if (!applicationId) {
      return NextResponse.json(
        { message: 'Invalid request: Missing applicationId' },
        { status: 400 }
      );
    }

    const application = await prisma.application.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    if (!application) {
      return NextResponse.json({ message: 'No application found for this student' }, { status: 404 });
    }

    // Update admission result
    const updatedAdmissionResult = await prisma.admissionResult.update({
      where: { applicationId: application.id },
      data: {
        isConfirmed: confirmAdmission,
        confirmationDate: new Date(),
      },
    });

    // Update application status
    await prisma.application.update({
      where: { id: application.id },
      data: {
        status: confirmAdmission
          ? ApplicationStatus.CONFIRMED_ADMISSION
          : ApplicationStatus.REJECTED_ADMISSION,
      },
    });

    // Save uploaded documents (if confirmed)
    if (confirmAdmission) {
      const documentEntries = Array.from(formData.entries()).filter(
        ([key]) => key !== 'applicationId' && key !== 'confirmAdmission'
      );

      const documentCreations = documentEntries.map(([key, value]) => {
        const documentType = key as PrismaDocumentType;
        const file = value as File;
        const filePath = `/uploads/${userId}/admission/${file.name}`;

        return prisma.document.create({
          data: {
            applicationId: application.id,
            documentType,
            filePath,
          },
        });
      });

      await prisma.$transaction(documentCreations);
    }

    return NextResponse.json(
      { message: 'Admission status updated successfully', result: updatedAdmissionResult },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update admission status error:', error);
    return NextResponse.json({ message: 'Something went wrong' }, { status: 500 });
  }
}
