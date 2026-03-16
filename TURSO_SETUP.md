# Turso Database Setup Guide

คู่มือการตั้งค่า Turso Database สำหรับ Mansharepro Blog

---

## 🚀 เริ่มต้นใช้งาน

### 1. สร้าง Turso Account

1. ไปที่ [https://turso.tech](https://turso.tech)
2. Sign up ด้วย GitHub หรือ Email
3. สร้าง Database ใหม่

### 2. รับ Database Credentials

หลังจากสร้าง Database แล้ว:

1. **Database URL:**
   - ไปที่ Database Dashboard
   - คัดลอก URL (รูปแบบ: `libsql://your-db-name.turso.io`)

2. **Auth Token:**
   - ไปที่ Tokens tab
   - สร้าง Token ใหม่หรือใช้ Token ที่มีอยู่
   - คัดลอก Token

### 3. ตั้งค่า Environment Variables

สร้างไฟล์ `.env` ใน root directory:

```bash
cp .env.example .env
```

แก้ไข `.env`:

```env
TURSO_DATABASE_URL=libsql://your-db-name.turso.io
TURSO_AUTH_TOKEN=your-auth-token-here
```

### 4. สร้าง Database Schema

รันคำสั่งเพื่อสร้างตารางในฐานข้อมูล:

```bash
# Generate migrations
npm run db:generate

# Push schema to database
npm run db:push
```

หรือใช้วิธี Manual:

1. เปิด Turso Dashboard
2. ไปที่ Database ของคุณ
3. คลิก "Query" tab
4. วาง SQL จาก `lib/db/seed.sql`
5. กด Run

### 5. ตรวจสอบ Database

```bash
# เปิด Drizzle Studio
npm run db:studio
```

Drizzle Studio จะเปิดที่ `http://localhost:5555` ให้คุณดูข้อมูลใน database

---

## 📁 โครงสร้างไฟล์

```
lib/
├── db/
│   ├── index.ts          # Database client
│   ├── schema.ts         # Drizzle schema
│   └── seed.sql          # SQL สำหรับสร้างตาราง
├── blog-db.ts            # Blog database functions
└── drizzle/              # Migrations (auto-generated)

app/
├── blog/
│   ├── lib.ts            # Re-export จาก blog-db.ts
│   └── types.ts          # TypeScript types
├── routes/
│   ├── admin/
│   │   ├── posts.tsx                    # รายการบทความทั้งหมด
│   │   ├── posts.new.tsx                # สร้างบทความใหม่
│   │   ├── posts.edit.$slug.tsx         # แก้ไขบทความ
│   │   └── posts.delete.$slug.tsx       # ลบบทความ
│   ├── blog.tsx            # หน้าแสดงบทความ (public)
│   └── blog.$slug.tsx      # หน้าแสดงบทความแต่ละเรื่อง (public)
```

---

## 🎯 การใช้งาน

### Admin Dashboard

เข้าถึงได้ที่: `/admin/posts`

#### สร้างบทความใหม่
1. คลิก "+ สร้างบทความใหม่"
2. กรอกข้อมูล:
   - **Slug**: URL identifier (เช่น `my-first-post`)
   - **Title**: ชื่อบทความ
   - **Description**: คำอธิบายสั้นๆ
   - **Image URL**: ลิงก์รูปภาพ (optional)
   - **Tags**: แท็ก คั่นด้วยลูกน้ำ
   - **Content**: เนื้อหา (Markdown)
   - **Published**: เผยแพร่ทันที
3. คลิก "Create Post"

#### แก้ไขบทความ
1. คลิก "Edit" ในรายการบทความ
2. แก้ไขข้อมูลที่ต้องการ
3. คลิก "Save Changes"

#### ลบบทความ
1. คลิก "Delete" ในรายการบทความ
2. ยืนยันการลบ

---

## 🔧 Database Schema

### blog_posts

| Column | Type | Description |
|---|---|---|
| id | INTEGER | Primary Key |
| slug | TEXT | URL slug (unique) |
| title | TEXT | บทความ title |
| description | TEXT | คำอธิบายสั้นๆ |
| content | TEXT | เนื้อหา (Markdown) |
| html | TEXT | HTML (auto-generated) |
| image | TEXT | รูปภาพ URL |
| published | INTEGER | สถานะเผยแพร่ (0/1) |
| created_at | TEXT | วันที่สร้าง |
| updated_at | TEXT | วันที่อัปเดต |

### blog_post_tags

| Column | Type | Description |
|---|---|---|
| id | INTEGER | Primary Key |
| post_id | INTEGER | Foreign Key → blog_posts.id |
| tag | TEXT | แท็ก |

---

## 🌐 Vercel Deployment

Turso เข้ากันได้กับ Vercel โดยตรง!

### 1. ตั้งค่า Environment Variables ใน Vercel

ไปที่ Vercel Dashboard → Project → Settings → Environment Variables

เพิ่ม:
- `TURSO_DATABASE_URL`
- `TURSO_AUTH_TOKEN`

### 2. Deploy

```bash
vercel deploy --prod
```

### 3. รัน Migration หลัง Deploy

```bash
vercel env pull
npm run db:push
```

---

## 📝 API Functions

### Import

```typescript
import {
  getAllPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost,
  getRecentPosts,
  getPostsByTag,
  getAllTags,
} from "~/blog/lib";
```

### Examples

```typescript
// ดึงบทความทั้งหมด (published only)
const posts = await getAllPosts({ publishedOnly: true });

// ดึงบทความเดียว
const post = await getPostBySlug("my-first-post");

// สร้างบทความใหม่
await createPost({
  slug: "my-first-post",
  title: "My First Post",
  description: "Hello World",
  content: "# Hello\nThis is my first post",
  tags: ["hello", "world"],
  published: true,
});

// อัปเดตบทความ
await updatePost("my-first-post", {
  title: "Updated Title",
  published: false,
});

// ลบบทความ
await deletePost("my-first-post");

// ดึงบทความล่าสุด 5 เรื่อง
const recentPosts = await getRecentPosts(5);

// ดึงบทความตาม tag
const tagPosts = await getPostsByTag("tutorial");

// ดึง tags ทั้งหมด
const allTags = await getAllTags();
```

---

## 🛠️ Troubleshooting

### Error: "Failed to connect to database"

- ตรวจสอบ `TURSO_DATABASE_URL` และ `TURSO_AUTH_TOKEN`
- ตรวจสอบว่า Database ยังไม่ถูกลบ
- ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต

### Error: "Table does not exist"

- รัน `npm run db:push` เพื่อสร้างตาราง
- หรือใช้ SQL จาก `lib/db/seed.sql` ใน Turso Dashboard

### Error: "Slug already exists"

- Slug ต้องไม่ซ้ำกัน
- เปลี่ยน Slug หรือลบบทความเดิมออก

---

## 📚 Resources

- [Turso Documentation](https://docs.turso.tech)
- [Drizzle ORM Documentation](https://orm.drizzle.team)
- [LibSQL Client](https://github.com/libsql/libsql-client-ts)

---

## 🎯 Next Steps

1. ✅ ตั้งค่า Turso Database
2. ✅ รัน Migration
3. ✅ สร้างบทความแรกใน `/admin/posts/new`
4. ✅ ดูบทความที่ `/blog`
5. ✅ Deploy ขึ้น Vercel

Happy Blogging! 🎉
