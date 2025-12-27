-- CreateTable
CREATE TABLE `pelaut` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nama` VARCHAR(191) NOT NULL,
    `nik` VARCHAR(191) NOT NULL,
    `tglLahir` DATETIME(3) NOT NULL,
    `noHp` VARCHAR(191) NOT NULL,
    `posisi` VARCHAR(191) NOT NULL,
    `status` ENUM('Pending', 'Lolos', 'Blacklist') NOT NULL DEFAULT 'Pending',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pelaut_nik_key`(`nik`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `document` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `pelautId` INTEGER NOT NULL,
    `ktp` BOOLEAN NOT NULL DEFAULT false,
    `bukuPelaut` BOOLEAN NOT NULL DEFAULT false,
    `bst` BOOLEAN NOT NULL DEFAULT false,
    `passport` BOOLEAN NOT NULL DEFAULT false,
    `mcu` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `document_pelautId_key`(`pelautId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `job_vacancy` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `namaKapal` VARCHAR(191) NOT NULL,
    `jenisKapal` VARCHAR(191) NOT NULL,
    `gaji` INTEGER NOT NULL,
    `negara` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `admin_log` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `pesan` VARCHAR(191) NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `document` ADD CONSTRAINT `document_pelautId_fkey` FOREIGN KEY (`pelautId`) REFERENCES `pelaut`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
