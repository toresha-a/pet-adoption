/*
  Warnings:

  - You are about to drop the column `contact` on the `Adopter` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email]` on the table `Adopter` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `email` to the `Adopter` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Adopter" DROP COLUMN "contact",
ADD COLUMN     "email" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Adopter_email_key" ON "public"."Adopter"("email");
