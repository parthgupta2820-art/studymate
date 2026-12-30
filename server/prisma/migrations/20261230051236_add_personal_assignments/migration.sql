-- CreateTable
CREATE TABLE "personal_assignments" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "deadline" TIMESTAMP(3) NOT NULL,
    "is_done" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "personal_assignments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "personal_assignments" ADD CONSTRAINT "personal_assignments_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
