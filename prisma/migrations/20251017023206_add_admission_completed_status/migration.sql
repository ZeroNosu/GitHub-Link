/*
  Warnings:

  - The values [ADMISSION_COMPLETED] on the enum `ApplicationStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ApplicationStatus_new" AS ENUM ('PENDING_REVIEW', 'DOCUMENTS_SUBMITTED', 'ELIGIBLE_FOR_EXAM', 'ADMISSION_ANNOUNCED', 'CONFIRMED_ADMISSION', 'REJECTED_ADMISSION', 'NOT_PROCESSED', 'WAITING_FOR_CALL');
ALTER TABLE "public"."Application" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Application" ALTER COLUMN "status" TYPE "ApplicationStatus_new" USING ("status"::text::"ApplicationStatus_new");
ALTER TYPE "ApplicationStatus" RENAME TO "ApplicationStatus_old";
ALTER TYPE "ApplicationStatus_new" RENAME TO "ApplicationStatus";
DROP TYPE "public"."ApplicationStatus_old";
ALTER TABLE "Application" ALTER COLUMN "status" SET DEFAULT 'PENDING_REVIEW';
COMMIT;

-- AlterEnum
ALTER TYPE "DocumentType" ADD VALUE 'ADMISSION_CONFIRMATION_4';
