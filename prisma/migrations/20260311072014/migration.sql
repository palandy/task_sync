-- CreateTable
CREATE TABLE "Pomodoro" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "workInterval" INTEGER NOT NULL DEFAULT 25,
    "breakInterval" INTEGER NOT NULL DEFAULT 5,
    "countInterval" INTEGER NOT NULL DEFAULT 4
);
