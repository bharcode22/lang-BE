-- CreateTable
CREATE TABLE "public"."SejarahKebudayaan" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SejarahKebudayaan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SejarahKebudayaanTranslation" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "lang" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "sejarahId" UUID NOT NULL,

    CONSTRAINT "SejarahKebudayaanTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SejarahKebudayaanTranslation_sejarahId_lang_key" ON "public"."SejarahKebudayaanTranslation"("sejarahId", "lang");

-- AddForeignKey
ALTER TABLE "public"."SejarahKebudayaanTranslation" ADD CONSTRAINT "SejarahKebudayaanTranslation_sejarahId_fkey" FOREIGN KEY ("sejarahId") REFERENCES "public"."SejarahKebudayaan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
