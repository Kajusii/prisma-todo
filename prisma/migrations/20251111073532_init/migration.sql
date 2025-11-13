/*
  Warnings:

  - Added the required column `todo` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "User" ADD COLUMN     "todo" TEXT NOT NULL;
