import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // الإيميل وكلمة السر من متغيّرات البيئة (.env) — ما تكتبهن بالكود
  const adminEmail = process.env.ADMIN_EMAIL || "admin@vitaxirpro.com";
  const oldAdminEmail = "admin@example.com"; // الإيميل القديم (بيتحوّل للجديد)
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword || adminPassword.length < 12) {
    throw new Error(
      "ADMIN_PASSWORD غير موجود أو أقصر من 12 حرف — ضيفه بملف .env"
    );
  }
  const adminFullName = "Admin User";
  const adminPhone = "0000000000";

  // تشفير الباسورد
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  // تحقق إذا مستخدم ADMIN موجود
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  // إذا في أدمن بالإيميل القديم، غيّر إيميله وكلمة السر بدل ما نعمل أدمن تاني
  const oldAdmin = existingAdmin
    ? null
    : await prisma.user.findUnique({ where: { email: oldAdminEmail } });

  if (oldAdmin) {
    await prisma.user.update({
      where: { email: oldAdminEmail },
      data: { email: adminEmail, passwordHash: hashedPassword },
    });

    console.log(
      `Admin user ${oldAdminEmail} renamed to ${adminEmail} and password updated.`
    );
  } else if (!existingAdmin) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        passwordHash: hashedPassword,
        fullName: adminFullName,
        role: "ADMIN",
        phone: adminPhone,
        isActive: true,
      },
    });

    console.log(`Admin user ${adminEmail} created successfully.`);
  } else {
    // تحديث كلمة السر للأدمن الموجود
    await prisma.user.update({
      where: { email: adminEmail },
      data: { passwordHash: hashedPassword },
    });

    console.log(`Admin user ${adminEmail} password updated successfully.`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
