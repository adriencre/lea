-- AlterTable
ALTER TABLE "users" ADD COLUMN     "cases_completed" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "cases_failed" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "total_attempts" INTEGER NOT NULL DEFAULT 0;
