ิวิธีรันโปรเจกต์:

     - 1. clone project จาก github
    https://github.com/Marmexus/woxa-test.git

    - 2. cd woxa-test

    (ผ่าน Docker)
    - pnpm start

    (ผ่าน local)
    - cd apps/backend
      copy .env.example .env

      (แก้ไข postgres config เป็น database ของคุณ)
      NOTE :synchronize: true (จะสร้าง database table ให้อัตโนมัติ)

      cd apps/frontend
      copy .env.example .env

      cd ~
      pnpm install
      pnpm start:local

    - โปรเจกต์จะรันผ่าน Port = 3000

NOTE:

    Node.js >= 18.x
    pnpm >= 8.x
    PostgreSQL >= 14.x

Architecture Overview:

    Frontend:
        Framework: Next.js 16
        Language: Typescript
        Styling: Tailwind CSS 4
        UI Components: shadcn/ui, Radix UI
        State Management: Tanstack Query
        Forms: React Hook Form + Zod validation
        Charts: Recharts
        Icons: Lucide React
        Visualization: Recharts

    Backend:
        Framework: NestJS 10
        Language: Typescript
        Database: PostgreSQL with TypeORM
        Authentication: JWT
        Validation: class-validator, class-transformer
        Security: bcrypt
        Floating Number Lib: Decimal.js

    DevOps & Tools:
        Package Manager: pnpm
        Containerization: Docker, Docker Compose
        Code Quality: Prettier, ESLint

วิธีคำนวณ Profit/Loss:

    - Profit/Loss = (ราคาปัจจุบัน - ราคาที่ซื้อ) * จำนวนหุ้น
    - Profit/Loss Percentage = ((ราคาปัจจุบัน - ราคาที่ซื้อ) / ราคาที่ซื้อ) * 100
    - Total Balance = ราคาปัจจุบัน × จำนวนหุ้น (รวมทุกสินทรัพย์)

Improvements:

    - เพิ่ม Migration script
    - เพิ่ม Unit testing
    - เพิ่ม Redis ในการเก็บ refreshToken
    - เพิ่ม Function Logout
    - Cache Assets จาก External API ใน redis
    - เก็บ state user authenticated ใน custom hook
    - เพิ่ม Exception filter เพื่อ response ข้อมูลในรูปแบบเดียวกัน
