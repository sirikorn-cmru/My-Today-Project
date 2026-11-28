# My Today — Sprint 16: ลดความซับซ้อนของ UI + ธีม สว่าง/มืด/ตามระบบ — Version 3

เชื่อมโยงกลับ: [[index]]

เอกสารที่เกี่ยวข้อง: [[20260920-017-my-today-sprint15-smart-capture-task]] (Sprint ก่อนหน้าใน Version 3), [[20260806-001-my-today-sprint1-today-dashboard]] (Today Dashboard ที่ Sprint นี้ตัดส่วนประกอบออก), [[20260806-005-my-today-sprint5-notification-deadline-awareness]] (Notifications ที่ย้ายทางเข้า), [[20260806-007-my-today-sprint7-category-profile]] (Personal Profile ที่ซ่อนการ์ดข้อมูลเสริม), [[20260806-009-my-today-sprint8-universal-inbox-quick-capture]] (ปุ่ม Quick Capture ที่เปลี่ยนรูปแบบ), [[20260806-010-my-today-sprint9-timeline-priority-progress]] (Timeline/Life Progress ที่ย้ายทางเข้า/ตัดออกจาก Dashboard), [[20260829-014-my-today-sprint12-cloud-sync]] (Cloud Sync ที่ถูกซ่อน UI และบังคับปิด), [[20260905-016-my-today-sprint14-email-password-login]] (ฟอร์ม sign-in ที่คงไว้ไม่เปลี่ยน), [[20260806-012-my-today-sprint11-competition-demo-freeze]] (Freeze rule ของ Version 2 ที่เปิดช่องทางเข้าถึง Version 3 ผ่าน requirement intake ใหม่), [[20260806-002-my-today-sprint2-task-management]] / [[20260806-003-my-today-sprint3-calendar-schedule]] / [[20260806-004-my-today-sprint4-file-organizer]] / [[20260920-017-my-today-sprint15-smart-capture-task]] (ฟอร์ม Task/Event/File ที่ถูกตัดฟิลด์ในรอบที่ 2 — ดูหัวข้อ "เพิ่มเติม (20261128 รอบที่ 2)" ท้ายเอกสาร)

## หมายเหตุตำแหน่งใน Roadmap

Sprint นี้เป็น Sprint ที่ 5 ของ **Version 3** ต่อจาก Sprint 12 (Cloud Sync), Sprint 13 (Smart Capture from Image — Event), Sprint 14 (Email/Password Login) และ Sprint 15 (Smart Capture from Image — Task) — เปิดผ่านช่องทางเดียวกันคือ `requirement-intake` ใหม่ตามที่ Freeze rule ของ Sprint 11 ([[20260806-012-my-today-sprint11-competition-demo-freeze]]) เปิดไว้เอง ไม่ใช่การฝ่าฝืน Freeze ของ Version 2 แต่อย่างใด

## หมายเหตุสำคัญ — สเปกนี้เขียนย้อนหลัง (retroactive)

ต่างจาก Sprint ก่อนหน้าทั้งหมดที่เขียนสเปกก่อนแล้วจึงลงมือทำ งานของ Sprint 16 **ถูกสร้างและ push ขึ้น repo ไปแล้ว** ตามคำขอโดยตรงของผู้ใช้ (git commit `94d8e07`, 2026-11-28 — "Simplify UI: light/dark/system theme, 5-tab nav, clickable Dashboard cards") ก่อนจะมีสเปกฉบับนี้ — เอกสารนี้จึงทำหน้าที่บันทึกสิ่งที่สร้างไปแล้วให้เป็นสัญญาของ Sprint อย่างเป็นทางการย้อนหลัง และระบุอย่างตรงไปตรงมาว่าส่วนไหนตรวจแล้ว/ยังไม่ได้ตรวจ

**อัปเดต (20261128 รอบที่ 2):** ต่อมาในวันเดียวกัน ผู้ใช้ขอให้ปรับฟอร์ม Task/Event/File/Note/Link เพิ่มเติม ซึ่ง**ถูกสร้างและ push ไปแล้วเช่นกัน**ก่อนบันทึกลงสเปกนี้ (git commit `3d6d613` ฟอร์ม Task, `0a25677` ฟอร์ม Event, `104d7af` ฟอร์ม File/Note/Link — ทั้งหมด 2026-11-28) — ดูหัวข้อ "เพิ่มเติม (20261128 รอบที่ 2): ปรับฟอร์ม" ท้ายเอกสาร

**สถานะ:** โค้ดเสร็จและ push แล้ว (ทั้งรอบแรกและรอบที่ 2) ผ่าน `tsc`/`lint`/`build` และตรวจในเบราว์เซอร์แล้วบางส่วน แต่**ยังไม่ผ่าน Gate เต็มรูปแบบ** — ยังไม่ได้ตรวจโหมดมืดบนหน้า Calendar/Files/Inbox/Timeline (และหน้าอื่นๆ ตามรายการใน Gate 16 ด้านล่าง), ยังไม่ได้ทำ regression เต็มรูปแบบ, และยังไม่ได้ตรวจบน production หลัง deploy

## หมายเหตุสำคัญ — นี่ไม่ใช่การขัดแย้งกับสเปกเดิม แต่คือการ supersede อย่างเป็นทางการ

Sprint นี้**เปลี่ยนพฤติกรรม**ที่สเปก Sprint ก่อนหน้าหลายฉบับกำหนดไว้ (ดูหัวข้อ "สเปกเดิมที่ถูกแทนที่/เปลี่ยนพฤติกรรม" ด้านล่าง) — การเปลี่ยนแปลงเหล่านี้เป็นการตัดสินใจด้าน product อย่างตั้งใจผ่าน requirement intake ไม่ใช่บั๊กหรือการ regression โดยไม่รู้ตัว และ**ไม่แก้ไขไฟล์สเปกเดิมใดๆ** — สเปกเดิมยังคงเป็นบันทึกประวัติของสิ่งที่ Sprint นั้นส่งมอบ ส่วนสเปกนี้คือแหล่งอ้างอิงของพฤติกรรมปัจจุบันในจุดที่ทับซ้อนกัน

นอกจากนี้ทุกสิ่งที่ถูกตัดออกจาก UI ใช้หลัก **"ซ่อน ไม่ใช่ลบ" (hidden-not-deleted)** — โค้ด component และข้อมูลยังอยู่ครบ สามารถย้อนกลับได้ (ดู Business Rule ข้อ 3)

## เป้าหมาย

ลดความแออัดของ UI โดยเฉพาะบนมือถือ — ทำให้ Dashboard เหลือเฉพาะสิ่งที่ตอบคำถาม "วันนี้มีอะไร" ได้ทันที (header + การ์ดสรุป 4 ใบที่กดเข้าไปดูรายการได้), ลดแถบนำทางด้านล่างจาก 7 แท็บเหลือ 5 แท็บ, ตัดส่วนที่ไม่จำเป็นในหน้าโปรไฟล์ออก และเพิ่มธีม สว่าง/มืด/ตามระบบ พร้อมปรับรูปลักษณ์ให้ดูทันสมัยขึ้น

## สเปกเดิมที่ถูกแทนที่/เปลี่ยนพฤติกรรม

- **Sprint 1 — Today Dashboard ([[20260806-001-my-today-sprint1-today-dashboard]]):** Dashboard แสดง**เฉพาะ header + การ์ดสรุป 4 ใบ**เท่านั้น — **ตัดออกจาก Dashboard:** "ความคืบหน้าวันนี้" (Life Progress ของ Sprint 9), "การแจ้งเตือนสำคัญ", "งานของวันนี้", "ตารางวันนี้", รายการ "ใกล้ครบกำหนด" และ Footer/ลิงก์ Privacy — component `TodayTasks`/`TodaySchedule`/`Upcoming`/`LifeProgress` ยังอยู่ในโค้ดแต่ไม่ถูกใช้แล้ว ปุ่มลอย "+ เพิ่มงาน" ยังคงอยู่
- **Sprint 5 — Notification & Deadline Awareness ([[20260806-005-my-today-sprint5-notification-deadline-awareness]]):** ตัดแท็บ "แจ้งเตือน" และ badge จำนวนที่ยังไม่อ่านบนแท็บนั้นออกจากแถบนำทางด้านล่าง — เข้าหน้าแจ้งเตือนได้ทางเดียวคือไอคอนกระดิ่ง (พร้อมจำนวนที่ยังไม่อ่าน) ใน header ของ Dashboard และตัดรายการแจ้งเตือนด่วนแบบ inline บน Dashboard ออก
- **Sprint 8 — Universal Inbox + Quick Capture ([[20260806-009-my-today-sprint8-universal-inbox-quick-capture]]):** ปุ่มลอย Quick Capture เปลี่ยนจากปุ่มแบบมีข้อความ ("⚡ Add to My Today") เป็นปุ่มกลมไอคอนอย่างเดียวขนาด 48px (⚡) มี `title`/`aria-label` = "Add to My Today" — **พฤติกรรมไม่เปลี่ยน**; badge บนแท็บ Inbox ไม่เปลี่ยน
- **Sprint 9 — Timeline + Smart Priority + Life Progress ([[20260806-010-my-today-sprint9-timeline-priority-progress]]):** ตัดแท็บ "Timeline" ออกจากแถบนำทางด้านล่าง — เข้า Timeline ผ่านไอคอน 🕒 ใหม่ใน header ของ Dashboard (`aria-label` = "Timeline") และตัดส่วน Life Progress ออกจาก Dashboard (Business Rule ข้อ 3 ของ Sprint 9 ที่ห้ามแสดง "คะแนน" ไม่ได้รับผลกระทบ)
- **Sprint 7 — Life Area & Personal Profile ([[20260806-007-my-today-sprint7-category-profile]]):** ตัดการ์ด "ข้อมูลเสริม (ไม่บังคับ)" (รหัสนักศึกษา, คณะ, สาขา, องค์กร, ตำแหน่ง) ออกจาก UI หน้า Profile — ฟิลด์เหล่านี้ยังอยู่ใน data model และค่าที่บันทึกไว้แล้ว**ยังถูกเก็บรักษาไว้ ไม่ถูกลบ** แต่ผู้ใช้แก้ไขผ่าน UI ไม่ได้อีกต่อไป
- **Sprint 12 — Cloud Sync ([[20260829-014-my-today-sprint12-cloud-sync]]):** ตัดสวิตช์เปิด/ปิด Cloud Sync, ข้อความสถานะ sync และแบนเนอร์ error ของ sync ออกจากหน้า Profile — การ์ดเปลี่ยนชื่อเป็น "บัญชีผู้ใช้" และยังคงการ sign in ด้วย Google/Email และ sign out ไว้ (จำเป็นสำหรับ Smart Capture ของ Sprint 13/15) — **sync ถูกบังคับปิดทุก session:** `useCloudSync` เริ่มต้นด้วย sync ปิดเสมอ ไม่ว่าค่า `my-today:sync-enabled` ที่เก็บไว้จะเป็นอะไร ควบคุมด้วยค่าคงที่ที่ export ไว้ `CLOUD_SYNC_UI_VISIBLE = false` ใน `src/hooks/useCloudSync.ts` (เปลี่ยนเป็น `true` เพื่อคืนสวิตช์และสถานะที่บันทึกไว้) — โค้ด sync ทั้งหมด, `firestore.rules` และ Firestore collections ยังอยู่ครบ
  - **⚠️ ขัดกับ Business Rule ข้อ 2 ของ Sprint 12 (ผู้ใช้เลือก opt in ได้) โดยตรง** — นี่คือ**การตัดสินใจด้าน product อย่างตั้งใจและย้อนกลับได้** ไม่ใช่บั๊ก: ผู้ใช้ไม่สามารถเปิด Cloud Sync ได้อีกจนกว่าจะเปลี่ยน `CLOUD_SYNC_UI_VISIBLE` กลับเป็น `true`
- **Sprint 14 — Email/Password Login ([[20260905-016-my-today-sprint14-email-password-login]]):** **ไม่เปลี่ยนแปลง** — ฟอร์ม sign-in ยังคงอยู่ครบ
- **(รอบที่ 2, 20261128) Sprint 2 — Task Management ([[20260806-002-my-today-sprint2-task-management]]):** ฟอร์ม Task ตัดฟิลด์ "รายละเอียด" และ "Life Area" ออก, เปลี่ยนป้าย "วันที่กำหนดส่ง" เป็น "วันที่", ช่องเวลาเป็นแบบ 24 ชั่วโมง
- **(รอบที่ 2) Sprint 3 — Calendar & Schedule ([[20260806-003-my-today-sprint3-calendar-schedule]]):** ฟอร์ม Event ตัดฟิลด์ "รายละเอียด" และ "Life Area" ออก, เวลาเริ่ม/เวลาสิ้นสุดเป็นแบบ 24 ชั่วโมง
- **(รอบที่ 2) Sprint 4 — File Organizer ([[20260806-004-my-today-sprint4-file-organizer]]):** ฟอร์ม File ตัดฟิลด์ "Life Area" ออก
- **(รอบที่ 2) Sprint 7 — Life Area ([[20260806-007-my-today-sprint7-category-profile]]):** ⚠️ ผลข้างเคียงระดับ product — **ไม่มีฟอร์มใดในแอปที่กำหนด Life Area ให้ข้อมูลได้อีกต่อไป** (ดูรายละเอียดในหัวข้อรอบที่ 2)
- **(รอบที่ 2) Sprint 8 — Universal Inbox + Quick Capture ([[20260806-009-my-today-sprint8-universal-inbox-quick-capture]]):** ฟอร์ม Note/Link ตัดฟิลด์ "Life Area" ออก — ขั้นตอน "จัดระเบียบจาก Inbox เข้า Life Area" ทำผ่านฟอร์มไม่ได้อีก (flow Quick Capture เองไม่เปลี่ยน)
- **(รอบที่ 2) Sprint 15 — Smart Capture for Task ([[20260920-017-my-today-sprint15-smart-capture-task]]):** รายการฟิลด์ของฟอร์ม Task เปลี่ยน (ไม่มีรายละเอียด/Life Area) แต่ prefill จาก Smart Capture (title/dueDate/dueTime/location) ไม่ได้รับผลกระทบ

## Feature Requirements / User Stories

1. **ธีม สว่าง/มืด/ตามระบบ:**
   - ในฐานะผู้ใช้ ฉันต้องการเลือกธีม "สว่าง" / "มืด" / "ตามระบบ" ได้จากการ์ด "ธีม" ด้านบนสุดของหน้า Profile (segmented radiogroup มีไอคอน ☀️/🌙/💻) เพื่อให้ใช้งานสบายตาตามสภาพแสงและความชอบ
   - เก็บใน LocalStorage key `my-today:theme` (ค่า `'light'|'dark'|'system'`, ค่าเริ่มต้น `'system'`) เป็นค่าต่ออุปกรณ์ ไม่ sync
   - ใช้ผ่าน attribute `data-theme` บน `<html>`; inline script ใน `index.html` ใส่ธีมก่อน paint ครั้งแรกเพื่อไม่ให้หน้าจอกระพริบสว่างก่อน; โหมด `'system'` ตาม `prefers-color-scheme` แบบ live
   - Implementation: CSS variables สำหรับ slate scale + surface ใน `src/index.css`, `tailwind.config.js` map `slate` ไปที่ variables และตั้ง `darkMode` selector เป็น `[data-theme="dark"]`; `bg-white` และสี pastel ถูก remap สำหรับโหมดมืดใน `index.css`; hook ใหม่ `src/hooks/useTheme.ts` ถูกเรียกจาก `App.tsx` เท่านั้นและส่งต่อให้ `ProfilePage` ผ่าน props (ตามหลัก single owner of state ของโปรเจกต์); ตั้ง `color-scheme` ให้ date/time picker ของเบราว์เซอร์เข้ากับธีม; input ใช้พื้นหลังตามธีม (`inputClass` มี `bg-white`)
2. **ปรับรูปลักษณ์:** header ของแต่ละหน้า (`pageHeaderClass`) ใช้ gradient น้ำเงิน→คราม พร้อมเงา; การ์ดสรุปมี hover lift
3. **แถบนำทางด้านล่างลดจาก 7 แท็บเหลือ 5:** วันนี้ / Inbox / งานทั้งหมด / ปฏิทิน / ไฟล์ — เหตุผล: แออัดเกินไปบนมือถือ; Timeline และแจ้งเตือนย้ายออกจากแถบ (ดูหัวข้อสเปกเดิมด้านบน)
4. **การ์ดสรุปบน Dashboard กดได้:**
   - ในฐานะผู้ใช้ ฉันต้องการกดการ์ดสรุปแต่ละใบแล้วไปเห็นรายการงานที่ตรงกับตัวเลขบนการ์ดนั้นทันที
   - การ์ดลิงก์ไปที่ `/tasks?view=<today|done|pending|soon>`; หน้า Tasks อ่าน query param `view` แล้วแสดงแบนเนอร์ "กำลังแสดง: <label> (<count>)" พร้อมปุ่ม "ดูทั้งหมด ✕" เพื่อล้างตัวกรอง
   - ตัวเลขบน Dashboard และรายการในหน้า Tasks ใช้ predicate เดียวกันคือ `matchesTaskView` ใน `src/lib/taskUtils.ts` เพื่อให้ตัวเลขบนการ์ดเท่ากับจำนวนแถวที่เปิดเห็นเสมอ
   - นิยาม: `today` = ครบกำหนดวันนี้; `done` = ครบกำหนดวันนี้และสถานะ Done; `pending` = ครบกำหนดวันนี้และสถานะไม่ใช่ Done; `soon` = ครบกำหนดใน 1–3 วันข้างหน้า (`SOON_WINDOW_DAYS = 3`) และไม่ใช่ Done — รายการที่ `inInbox` ถูกตัดออกเสมอ
   - ถ้า URL มีทั้ง `view` และ `taskId` การจัดการ `taskId` เดิมจะล้าง `view` ออก

## Business Rules

1. **ธีมเป็นค่าต่ออุปกรณ์ ไม่ sync เด็ดขาด:** `my-today:theme` อยู่ใน LocalStorage เท่านั้น ไม่ถูกส่งขึ้น Firestore และไม่เป็นส่วนของ `Profile` (pattern เดียวกับ `my-today:sync-enabled` ของ Sprint 12)
2. **ซ่อนฟีเจอร์แล้วต้องไม่ปล่อยให้ทำงานเงียบๆ อยู่เบื้องหลัง:** เมื่อซ่อนสวิตช์ Cloud Sync แล้ว sync ต้องถูกบังคับปิดจริง แม้ค่าที่เก็บไว้ใน `my-today:sync-enabled` จะเป็น `true` — ผู้ใช้ต้องไม่มีข้อมูลถูก sync โดยที่มองไม่เห็นและปิดไม่ได้
3. **ซ่อน ไม่ใช่ลบ (hidden-not-deleted):** UI ที่ตัดออกในรอบนี้ยังคงโค้ด (component/hook/sync logic/`firestore.rules`) และข้อมูล (เช่น ฟิลด์ข้อมูลเสริมของ Profile) ไว้ครบ เพื่อให้ย้อนกลับได้ — การบันทึกโปรไฟล์ต้องไม่ลบค่าข้อมูลเสริมที่เคยบันทึกไว้
4. **ตัวเลขบนการ์ด = จำนวนแถวในรายการ:** การ์ดสรุปแต่ละใบและรายการที่เปิดจากการ์ดนั้นต้องคำนวณจาก predicate เดียวกัน (`matchesTaskView`) ห้ามมีตรรกะนับแยกสองที่
5. **Non-regression:** CRUD ของ Task/Event/File/Note/Link, Quick Capture, Smart Capture (Sprint 13/15) และการ sign in/sign out (Google และ Email/Password) ต้องทำงานได้เหมือนเดิมทุกประการ
6. **Accessibility:** ตัวควบคุมใหม่ทั้งหมดต้องโฟกัสด้วยคีย์บอร์ดได้และมี focus ring ที่มองเห็นได้, ตัวเลือกธีมมี touch target อย่างน้อย 44px, ปุ่มที่มีแต่ไอคอน (Quick Capture ⚡, Timeline 🕒, กระดิ่ง) ต้องมี `aria-label`

## ขอบเขต (Scope)

### In scope

- ธีม สว่าง/มืด/ตามระบบ ตาม Feature Requirement ข้อ 1 (การ์ด "ธีม" ในหน้า Profile, `useTheme`, CSS variables, inline script กันกระพริบ)
- ปรับรูปลักษณ์ header แบบ gradient และ hover lift ของการ์ดสรุป
- ลดแถบนำทางด้านล่างเหลือ 5 แท็บ, ย้ายทางเข้า Timeline/แจ้งเตือนไปที่ header ของ Dashboard
- Dashboard เหลือ header + การ์ดสรุป 4 ใบที่กดได้ พร้อมตัวกรอง `view` ในหน้า Tasks
- ปุ่ม Quick Capture แบบไอคอนกลม
- ตัดการ์ดข้อมูลเสริมและส่วนควบคุม Cloud Sync ออกจากหน้า Profile, บังคับปิด sync ผ่าน `CLOUD_SYNC_UI_VISIBLE`

### Out of scope (ห้ามทำในรอบนี้)

- ตัวเลือกสีแบรนด์/สี accent ต่อธีม
- นำส่วนที่ตัดออกจาก Dashboard กลับมา
- ลบ component ที่ไม่ได้ใช้แล้ว (`TodayTasks`/`TodaySchedule`/`Upcoming`/`LifeProgress` ฯลฯ — คงไว้ตาม Business Rule ข้อ 3)
- แก้ไข Firestore rules หรือโค้ด Cloud Sync
- เพิ่ม widget ใหม่บน Dashboard
- ปรับสไตล์โหมดมืดเกินกว่าแนวทาง CSS variables/override ที่ระบุไว้

## Acceptance Criteria

- เลือกธีมแล้วค่ายังอยู่หลัง reload และเมื่อเลือก "ตามระบบ" ธีมเปลี่ยนตามการตั้งค่าระบบปฏิบัติการ
- ผู้ใช้โหมดมืดไม่เห็นหน้าจอกระพริบสว่างตอนโหลดหน้า
- การ์ดสรุปทั้ง 4 ใบกดแล้วไปหน้า Tasks ที่กรองถูกต้อง และตัวเลขบนการ์ดเท่ากับจำนวนแถวที่แสดง
- ปุ่ม "ดูทั้งหมด ✕" ล้างตัวกรองได้
- แถบนำทางด้านล่างแสดง 5 แท็บพอดี
- Timeline และหน้าแจ้งเตือนยังเข้าถึงได้จาก header ของ Dashboard
- sync ไม่ทำงาน แม้ `my-today:sync-enabled` ใน storage จะเป็น `true`
- หน้า Profile ไม่มีสวิตช์ Cloud Sync และไม่มีการ์ดข้อมูลเสริม แต่การ sign in/sign out และการบันทึกโปรไฟล์ยังทำงานได้
- ค่าข้อมูลเสริมของโปรไฟล์ที่เคยบันทึกไว้ยังคงอยู่หลังบันทึกโปรไฟล์ใหม่
- **(รอบที่ 2)** ฟอร์ม Task และ Event ไม่มีฟิลด์ "รายละเอียด" และ "Life Area"; ฟอร์ม File/Note/Link ไม่มีฟิลด์ "Life Area"
- **(รอบที่ 2)** ตัวเลือกเวลาให้เลือกชั่วโมง 00–23 และนาที 00–59; Task ที่บันทึกเวลา 18:45 แสดงเป็น "18:45"
- **(รอบที่ 2)** บันทึก Event เวลา 14:05–16:30 แล้วแสดงเป็น "14:05-16:30"
- **(รอบที่ 2)** แก้ไข Task/Event เดิมที่มีรายละเอียดหรือ Life Area อยู่แล้วกดบันทึก ค่าเหล่านั้นต้องไม่หายไป
- **(รอบที่ 2)** ยังสร้าง Note และ Link จาก Quick Capture ได้ และปรากฏใน Inbox

## Gate (เกณฑ์ผ่าน Sprint)

**Gate 16:** ต้องยืนยัน Acceptance Criteria ทุกข้อด้านบนจริง รวมถึง non-regression ตาม Business Rule ข้อ 5 บน production หลัง deploy

**สถานะ Gate 16 ณ 2026-11-28 (ยังไม่ผ่านเต็มรูปแบบ):**

- **ตรวจแล้ว:** screenshot โหมดมืดของหน้า Dashboard / Profile / ฟอร์ม Task; การ์ด 2 จาก 4 ใบ (pending = 2, soon = 4) ตัวเลขตรงกับจำนวนแถวในรายการ; ปุ่มล้างตัวกรองทำงาน; ลิงก์ Timeline ใน header ทำงาน; หน้า Profile ไม่มีส่วน sync/การ์ดข้อมูลเสริม; `tsc`/`lint`/`build` ผ่าน
- **ตรวจแล้ว (รอบที่ 2 — ฟอร์ม):** ฟอร์ม Task — สร้างงานเวลา 18:45 การ์ดแสดง "พรุ่งนี้ 18:45" เปิดแก้ไขซ้ำเห็น 18/45 และไม่มีป้าย รายละเอียด/Life Area; ฟอร์ม Event บน `/calendar` — สร้าง 14:05–16:30 แสดงเป็น "14:05-16:30" ฟอร์มไม่มี รายละเอียด/Life Area และไม่มี native time input; ฟอร์ม Note/Link/File ที่เปิดผ่าน Quick Capture ไม่มี Life Area; Note และ Link บันทึกเข้า Inbox ได้; ลบข้อมูลทดสอบออกแล้ว; `tsc` และ `lint` ผ่าน
- **ยังไม่ได้ตรวจ (รายการค้าง):**
  - โหมดมืดบนหน้า Calendar / Files / Inbox / Timeline / Notifications / Life Areas และ modal อื่นนอกจาก TaskForm
  - การ์ด "งานทั้งหมดวันนี้" และ "เสร็จแล้ว" ว่าตัวเลขตรงกับรายการ
  - ยืนยันขณะรันจริงว่าค่า `my-today:sync-enabled = true` ที่เก็บไว้ถูกเพิกเฉยจริง
  - ตรวจบน production หลัง deploy (รวมการเปลี่ยนแปลงฟอร์มรอบที่ 2)
  - ทดสอบข้ามเบราว์เซอร์กับผู้ใช้จริง
  - **(รอบที่ 2)** การแก้ไขแล้วบันทึกข้อมูลเดิมที่มีรายละเอียด/Life Area แล้วค่าไม่หาย — **ใช้เหตุผลจากโค้ดเท่านั้น ยังไม่ได้ทดสอบจริง**
  - **(รอบที่ 2)** ฟอร์ม Event ที่เปิดจาก Quick Capture และจาก flow จัดระเบียบใน Inbox
  - **(รอบที่ 2)** ฟอร์ม File อัปโหลดไฟล์จริง
  - **(รอบที่ 2)** Smart Capture prefill เข้าฟอร์ม Task ใหม่ด้วยรูปจริงบน production
  - **(รอบที่ 2)** โหมดมืดของ select เลือกเวลาแบบใหม่ (`TimeInput24`)

---

## เพิ่มเติม (20261128 รอบที่ 2): ปรับฟอร์ม

### ที่มา — เขียนย้อนหลังเช่นเดียวกับรอบแรก

การเปลี่ยนแปลงในหัวข้อนี้**ถูกสร้างและ push ขึ้น repo ไปแล้ว**ตามคำขอโดยตรงของผู้ใช้ ก่อนจะถูกบันทึกลงสเปก — git commit `3d6d613` (ฟอร์ม Task), `0a25677` (ฟอร์ม Event), `104d7af` (ฟอร์ม File/Note/Link) ทั้งหมดลงวันที่ 2026-11-28 — หัวข้อนี้จึงบันทึกสิ่งที่สร้างไปแล้วให้เป็นส่วนหนึ่งของสัญญา Sprint 16 อย่างเป็นทางการ โดยไม่แก้ไขไฟล์สเปกเดิมใดๆ

### สิ่งที่เปลี่ยน

1. **ฟอร์ม Task (`TaskFormModal`):** ตัดฟิลด์ "รายละเอียด" (description) และ "Life Area" ออก; เปลี่ยนป้าย "วันที่กำหนดส่ง" เป็น "วันที่"; ช่องเวลาเป็นตัวเลือกแบบ 24 ชั่วโมง — ฟิลด์ที่เหลือ: ชื่องาน, วันที่, เวลา (24 ชม.), สถานที่, Priority, Status (ส่วน Related Files ในโหมดแก้ไขไม่เปลี่ยน)
2. **ฟอร์ม Event (`EventFormModal`):** ตัดฟิลด์ "รายละเอียด" และ "Life Area" ออก; เวลาเริ่มและเวลาสิ้นสุดเป็นตัวเลือกแบบ 24 ชั่วโมงทั้งคู่ — ฟิลด์ที่เหลือ: ชื่อกิจกรรม, ประเภท, วันที่, เวลาเริ่ม (24 ชม.), เวลาสิ้นสุด (24 ชม.), สถานที่
3. **ฟอร์ม File (`FileFormModal`), Note (`NoteFormModal`), Link (`LinkFormModal`):** ตัดฟิลด์ "Life Area" ออกเท่านั้น ส่วนอื่นคงไว้ทั้งหมด — Note ยังคงมี "เนื้อหา" (ตั้งใจคงไว้ เพราะเนื้อหาคือตัวบันทึกเอง), File ยังคงมี "หมวดหมู่" และ checklist ผูกกับ Task — ทั้งสามฟอร์มไม่มีช่องเวลา จึงไม่มีการเปลี่ยนเป็น 24 ชม.
4. **Component ใหม่ `src/components/TimeInput24.tsx`:** select สองตัว (ชั่วโมง 00–23, นาที 00–59) เก็บค่าเป็น `"HH:MM"` — รูปแบบเดียวกับที่เก็บอยู่เดิม ข้อมูลเดิมจึงไม่ต้อง migrate — **เหตุผล:** `<input type="time">` ของเบราว์เซอร์แสดง AM/PM หรือ 24 ชม. ตาม locale ของระบบปฏิบัติการ และไม่สามารถบังคับให้เป็น 24 ชม. ได้
5. **Props:** ตัด prop `lifeAreas` ออกจาก `TaskFormModal`/`EventFormModal`/`FileFormModal`/`NoteFormModal`/`LinkFormModal`, จาก `QuickCaptureModal` และจาก props ของ `DashboardPage` (ปรับผู้เรียกทั้งหมดแล้ว) — flow ของ Quick Capture เองไม่เปลี่ยน
6. **ข้อมูลไม่ถูกลบ:** `description` และ `lifeAreaId` ยังอยู่ใน data model ของ Task/CalendarEvent/FileRecord/Note/Link และค่าที่มีอยู่จะถูกคัดลอกผ่านเมื่อแก้ไข/บันทึก (ฟอร์มส่งค่าเดิมต่อไป) — ผู้ใช้เพียงแก้ไขผ่าน UI ไม่ได้อีก; Smart Capture prefill (title/dueDate/dueTime/location) ไม่ได้รับผลกระทบ

### สเปกเดิมที่ได้รับผลกระทบ (ลิงก์อ้างอิงเท่านั้น ไม่แก้ไขไฟล์เดิม)

- [[20260806-002-my-today-sprint2-task-management]] — ฟิลด์ description/Life Area และป้ายวันที่กำหนดส่งของ Task
- [[20260806-003-my-today-sprint3-calendar-schedule]] — ฟิลด์ของ Event
- [[20260806-004-my-today-sprint4-file-organizer]] — Life Area ของ File
- [[20260806-007-my-today-sprint7-category-profile]] — Life Area (ดูผลข้างเคียงด้านล่าง)
- [[20260806-009-my-today-sprint8-universal-inbox-quick-capture]] — ฟิลด์ของ Note/Link และ flow จัดระเบียบจาก Inbox
- [[20260920-017-my-today-sprint15-smart-capture-task]] — รายการฟิลด์ของฟอร์ม Task

### ⚠️ ผลข้างเคียงระดับ product ที่เจ้าของผลิตภัณฑ์ต้องตัดสินใจ — Life Area ไม่มีทางกำหนดได้อีกแล้ว

หลังการเปลี่ยนแปลงนี้ **ไม่มีฟอร์มใดในแอปที่กำหนด Life Area ให้ Task/Event/File/Note/Link ได้อีกเลย** ผลที่ตามมา:

- หน้า Life Areas (`/life-areas`), ตัวกรอง Life Area ในหน้า Tasks, ชื่อ Life Area บนการ์ด และ Life Progress บน Dashboard (ซึ่งถูกซ่อนไปแล้วในรอบแรก) จะสะท้อนเฉพาะ Life Area ที่ถูกกำหนดไว้**ก่อน**การเปลี่ยนแปลงนี้เท่านั้น — ข้อมูลใหม่ทุกชิ้นจะไม่มี Life Area
- ขั้นตอน "จัดระเบียบจาก Inbox เข้า Life Area" ของ Sprint 8 ทำผ่านฟอร์มไม่ได้อีกต่อไป
- แนวคิด Life Area เป็นหัวใจของ product positioning "One Life, One Workspace" และการรองรับหลาย persona ตาม Sprint 7

ทางเลือก (**สเปกนี้ไม่ได้ตัดสินแทน** — เจ้าของผลิตภัณฑ์ต้องเลือกอย่างตั้งใจผ่าน requirement intake ครั้งถัดไป):

1. **คงไว้ตามนี้** — ยอมรับว่า Life Area เป็นข้อมูลเดิมแบบอ่านอย่างเดียว
2. **คืน Life Area กลับมาในจุดเดียว** — เช่น ใน Detail modal หรือขั้นตอนจัดระเบียบจาก Inbox โดยไม่ทำให้ฟอร์มสร้างแออัดอีก
3. **ตัดฟีเจอร์ Life Area ออกทั้งหมด** — รวมหน้า Life Areas, ตัวกรอง และชื่อบนการ์ด (กระทบ positioning ของ product และสเปก Sprint 7 โดยตรง)

### Business Rules (เพิ่มเติม)

7. **เวลาแบบ 24 ชั่วโมงทุกจุดที่เลือกเวลาในฟอร์ม Task/Event:** ใช้ `TimeInput24` เก็บค่าเป็น `"HH:MM"` เสมอ
8. **ตัดฟิลด์ออกจาก UI ต้องไม่ลบหรือรีเซ็ตค่าที่เก็บไว้:** ขยายหลัก "ซ่อน ไม่ใช่ลบ" ของ Business Rule ข้อ 3 มาครอบคลุม `description`/`lifeAreaId` ของทุก entity — การแก้ไขแล้วบันทึกต้องคงค่าเดิมไว้
9. **Quick Capture และ Smart Capture ทำงานเหมือนเดิม:** การตัด prop `lifeAreas` ต้องไม่เปลี่ยนพฤติกรรมของ flow ทั้งสอง

### Acceptance Criteria และสถานะการตรวจ

Acceptance Criteria ที่เพิ่มในรอบนี้และสถานะตรวจแล้ว/ยังไม่ได้ตรวจ ถูกรวมไว้ในหัวข้อ "Acceptance Criteria" และ "สถานะ Gate 16" ด้านบนแล้ว (ระบุไว้ด้วยป้าย "(รอบที่ 2)") — Gate 16 ยังไม่ผ่านเต็มรูปแบบ
