/*
  Warnings:

  - A unique constraint covering the columns `[SKU]` on the table `Products` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Products_SKU_key" ON "Products"("SKU");
