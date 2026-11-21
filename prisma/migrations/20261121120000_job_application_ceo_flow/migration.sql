-- AlterEnum
ALTER TYPE "JobStatus" ADD VALUE 'INTERVIEWED';
ALTER TYPE "JobStatus" ADD VALUE 'PENDING_CEO_APPROVAL';
ALTER TYPE "JobStatus" ADD VALUE 'RETURNED_TO_HR';

-- AlterTable
ALTER TABLE "JobApplication" ADD COLUMN     "ceoNote" TEXT,
ADD COLUMN     "offeredJobTitle" TEXT,
ADD COLUMN     "offeredSalary" TEXT,
ADD COLUMN     "offeredStartDate" TIMESTAMP(3);
