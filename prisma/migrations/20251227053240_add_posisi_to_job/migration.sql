/*
  Warnings:

  - Added the required column `posisi` to the `job_vacancy` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `job_vacancy` ADD COLUMN `posisi` VARCHAR(191) NOT NULL;
