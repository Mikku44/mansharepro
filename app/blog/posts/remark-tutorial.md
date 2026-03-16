---
title: การใช้งาน Remark และ Rehype
date: 2025-03-16
description: เรียนรู้วิธีการใช้งาน Remark และ Rehype สำหรับการแปลง Markdown
tags:
  - tutorial
  - markdown
---

# การใช้งาน Remark และ Rehype

## Remark คืออะไร?

**Remark** คือเครื่องมือที่ใช้สำหรับประมวลผล Markdown ในระบบ JavaScript/TypeScript

## Rehype คืออะไร?

**Rehype** ใช้สำหรับประมวลผล HTML หลังจากที่ถูกแปลงจาก Markdown

## การทำงานร่วมกัน

```javascript
import remark from 'remark';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';

const result = await remark()
  .use(remarkRehype)
  .use(rehypeStringify)
  .process(markdownContent);
```

## ประโยชน์

1. **ความยืดหยุ่น**: สามารถเพิ่ม plugin ต่างๆ ได้
2. **ประสิทธิภาพ**: ประมวลผลได้รวดเร็ว
3. **TypeScript Support**: มี types ที่ครบถ้วน

หวังว่าบทความนี้จะเป็นประโยชน์!
