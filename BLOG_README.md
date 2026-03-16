# Blog System

ระบบบล็อกที่สร้างด้วย React Router, Remark และ Rehype พร้อม RSS Feed

## โครงสร้างไฟล์

```
app/
├── blog/
│   ├── posts/           # ไฟล์ Markdown สำหรับบล็อกโพสต์
│   │   ├── welcome.md
│   │   └── remark-tutorial.md
│   ├── lib.ts           # Utility functions สำหรับอ่านและแปลง Markdown
│   └── types.ts         # TypeScript types สำหรับบล็อก
└── routes/
    ├── blog.tsx         # หน้ารายการบล็อกทั้งหมด
    ├── blog.$slug.tsx   # หน้าแสดงบทความแต่ละเรื่อง
    └── feed.xml.ts      # RSS Feed endpoint
```

## การสร้างบล็อกโพสต์ใหม่

1. สร้างไฟล์ `.md` ใหม่ใน `app/blog/posts/`
2. เพิ่ม frontmatter ด้านบนสุดของไฟล์:

```markdown
---
title: ชื่อโพสต์
date: 2025-03-16
description: คำอธิบายสั้นๆ เกี่ยวกับโพสต์
tags:
  - tag1
  - tag2
draft: false  # ตั้งเป็น true เพื่อซ่อนโพสต์
---

เนื้อหาบล็อกของคุณ...
```

3. เขียนเนื้อหาด้วย Markdown

## Frontmatter Fields

- `title` (required): ชื่อโพสต์
- `date` (required): วันที่เผยแพร่ (รูปแบบ: YYYY-MM-DD)
- `description` (required): คำอธิบายสั้นๆ
- `tags` (optional): แท็กสำหรับจัดหมวดหมู่
- `draft` (optional): ถ้าเป็น `true` โพสต์จะไม่แสดงในรายการ

## URLs

- `/blog` - หน้ารายการบล็อกทั้งหมด
- `/blog/:slug` - หน้าแสดงบทความแต่ละเรื่อง
- `/feed.xml` - RSS Feed

## Dependencies

- `remark` - แปลง Markdown เป็น AST
- `remark-rehype` - แปลง Markdown AST เป็น HTML AST
- `rehype-stringify` - แปลง HTML AST เป็น HTML string
- `gray-matter` - อ่าน frontmatter จากไฟล์ Markdown
- `feed` - สร้าง RSS Feed
- `@tailwindcss/typography` - สไตล์สำหรับเนื้อหาบล็อก

## การปรับแต่ง RSS Feed

แก้ไขค่าคงที่ใน `app/routes/feed.xml.ts`:

```typescript
const SITE_URL = "http://localhost:5173";  // เปลี่ยนเป็น URL จริง
const BLOG_TITLE = "Mansharepro Blog";
const BLOG_DESCRIPTION = "บล็อกเกี่ยวกับเทคโนโลยีและการพัฒนาเว็บ";
```

## การใช้งาน

```bash
# รัน development server
npm run dev

# Build สำหรับ production
npm run build
```
