/*
  Warnings:

  - You are about to drop the `admin_log` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `admin_log`;

-- CreateTable
CREATE TABLE `blacklist` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `pelautId` INTEGER NOT NULL,
    `alasan` VARCHAR(191) NOT NULL,
    `tanggal` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `blacklist_pelautId_key`(`pelautId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `blacklist` ADD CONSTRAINT `blacklist_pelautId_fkey` FOREIGN KEY (`pelautId`) REFERENCES `pelaut`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
