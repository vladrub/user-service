-- CreateTable
CREATE TABLE "Article" (
    "id" SERIAL NOT NULL,
    "title" TEXT,
    "description" TEXT,

    CONSTRAINT "Article_pkey" PRIMARY KEY ("id")
);
