# 🐾 PetMatchPro - แอปพลิเคชันบริหารจัดการและจับคู่ผู้ดูแลสัตว์เลี้ยงอัจฉริยะ

## 📋 สารบัญ

1. [ภาพรวมระบบ](#ภาพรวมระบบ)
2. [ผู้ใช้งานและสิทธิ์](#ผู้ใช้งานและสิทธิ์)
3. [โครงสร้างฐานข้อมูล](#โครงสร้างฐานข้อมูล)
4. [รายการหน้าจอทั้งหมด](#รายการหน้าจอทั้งหมด)
5. [API Endpoints](#api-endpoints)
6. [Workflow ทั้งหมด](#workflow-ทั้งหมด)
7. [เทคโนโลยีที่ใช้](#เทคโนโลยีที่ใช้)
8. [โครงสร้างไฟล์](#โครงสร้างไฟล์)

---

## 🎯 ภาพรวมระบบ

PetMatchPro เป็นแอปพลิเคชันบริหารจัดการและจับคู่ผู้ดูแลสัตว์เลี้ยงอัจฉริยะที่เชื่อมต่อระหว่าง **ผู้เลี้ยงสัตว์เลี้ยง (Pet Owners)**, **ผู้ช่วยดูแลสัตว์เลี้ยง (Pet Sitters)** และ **ผู้ดูแลระบบ (Admin)** ภายใต้แนวคิด "Smart Pet Care Ecosystem"

### คุณสมบัติหลัก
- 🤖 **AI Matching Engine**: ระบบจับคู่อัจฉริยะตามพฤติกรรมสัตว์เลี้ยง, ระยะทาง, ความเชี่ยวชาญ
- 📍 **GPS Tracking**: ติดตามตำแหน่งผู้ช่วยดูแลแบบเรียลไทม์
- 💬 **Real-time Communication**: แชทและการแจ้งเตือนทันที
- 📊 **Smart Analytics**: Dashboard และรายงานสรุปอัจฉริยะ
- 💰 **Secure Payment**: ระบบการเงินปลอดภัยด้วยการหักค่าธรรมเนียมอัตโนมัติ
- 📱 **Mobile-First Design**: รองรับการใช้งานบนมือถือเป็นหลัก

---

## 👥 ผู้ใช้งานและสิทธิ์

### 1. ผู้ใช้ทั่วไป (Pet Owner)
**ลักษณะ**: ผู้เลี้ยงสัตว์เลี้ยงที่ต้องการหาผู้ช่วยดูแล

**สิทธิ์การใช้งาน:**
- ✅ สมัครสมาชิกและเข้าสู่ระบบ
- ✅ จัดการข้อมูลส่วนตัวและโปรไฟล์
- ✅ จัดการข้อมูลสัตว์เลี้ยง (พื้นฐาน, พฤติกรรม, การรักษา, การฉีดวัคซีน)
- ✅ ค้นหาผู้ช่วยดูแลสัตว์เลี้ยงใกล้เคียง
- ✅ ดูโปรไฟล์, รีวิว, และระยะทางของผู้ช่วย
- ✅ ส่งคำขอจองและชำระเงิน
- ✅ ยกเลิกคำขอจอง
- ✅ แชทกับผู้ช่วยดูแล
- ✅ ติดตามสถานะการจองและตำแหน่ง GPS
- ✅ ให้คะแนนและรีวิวหลังใช้บริการ
- ✅ บันทึกค่าใช้จ่ายและส่งออก PDF
- ✅ ดู Dashboard สถิติการใช้งาน

### 2. ผู้ช่วยดูแลสัตว์เลี้ยง (Pet Sitter)
**ลักษณะ**: ผู้ให้บริการดูแลสัตว์เลี้ยงมืออาชีพ

**สิทธิ์การใช้งาน:**
- ✅ ลงทะเบียนและเข้าสู่ระบบ
- ✅ สร้างและแก้ไขโปรไฟล์ผู้ช่วย
- ✅ อัปโหลดเอกสารยืนยันตัวตน
- ✅ ระบุพื้นที่ให้บริการและรัศมี
- ✅ กำหนดประเภทสัตว์เลี้ยงที่รับดูแล
- ✅ ตั้งค่าอัตราค่าบริการ
- ✅ ตั้งค่าสถานะความพร้อม (Available/Unavailable)
- ✅ รับ/ปฏิเสธคำขอจอง
- ✅ แชทกับผู้เลี้ยง
- ✅ ติดตามสถานะการดูแล (เริ่มงาน/จบงาน)
- ✅ บันทึกรายงานการดูแลพร้อมรูปภาพ/วิดีโอ
- ✅ ดู Dashboard รายได้และสถิติงาน
- ✅ แจ้งถอนเงินรายได้

### 3. ผู้ดูแลระบบ (Admin)
**ลักษณะ**: ผู้บริหารจัดการระบบทั้งหมด

**สิทธิ์การใช้งาน:**
- ✅ จัดการข้อมูลผู้ใช้ทั้งหมด (ผู้เลี้ยง/ผู้ช่วย)
- ✅ ตรวจสอบและอนุมัติเอกสารผู้ช่วยใหม่
- ✅ จัดการข้อมูลสัตว์เลี้ยง
- ✅ จัดการข้อมูลการจอง
- ✅ ดู Dashboard สถิติรวมของระบบ
- ✅ จัดการข้อคิดเห็นและรายงานปัญหา
- ✅ สำรองข้อมูลและกู้คืนระบบ
- ✅ ตั้งค่าระบบและช่วงราคามาตรฐาน (Min-Max)
- ✅ ตรวจสอบการโอนเงินและอนุมัติการจ่ายเงิน
- ✅ ดำเนินการโอนเงินให้ผู้ช่วย (หลังหักค่าธรรมเนียม)

---

## 🗄️ โครงสร้างฐานข้อมูล

### ตารางหลัก (Core Tables)

#### 1. **users** - ข้อมูลผู้ใช้ทั่วไป
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    full_name VARCHAR(255),
    avatar_url VARCHAR(500),
    role VARCHAR(20) DEFAULT 'owner', -- 'owner', 'sitter', 'admin'
    is_verified BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 2. **pet_sitters** - ข้อมูลผู้ช่วยดูแลสัตว์เลี้ยง
```sql
CREATE TABLE pet_sitters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    bio TEXT,
    address TEXT,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    service_radius_km INTEGER DEFAULT 5,
    id_card_url VARCHAR(500),
    verification_status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'verified', 'rejected'
    is_available BOOLEAN DEFAULT true,
    average_rating DECIMAL(3,2) DEFAULT 0.00,
    total_reviews INTEGER DEFAULT 0,
    total_earnings DECIMAL(12,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### 3. **pets** - ข้อมูลสัตว์เลี้ยง
```sql
CREATE TABLE pets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID REFERENCES users(id),
    name VARCHAR(255) NOT NULL,
    species VARCHAR(100) NOT NULL, -- 'dog', 'cat', 'bird', 'rabbit', 'other'
    breed VARCHAR(255),
    gender VARCHAR(20), -- 'male', 'female'
    age_years INTEGER,
    age_months INTEGER,
    weight_kg DECIMAL(5,2),
    profile_image_url VARCHAR(500),
    behavior_notes TEXT,
    special_notes TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### 4. **services** - ประเภทบริการ
```sql
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sitter_id UUID REFERENCES pet_sitters(id),
    service_type VARCHAR(100) NOT NULL, -- 'pet_sitting', 'dog_walking', 'grooming', 'veterinary_care'
    pet_type VARCHAR(100), -- 'general', 'small', 'special'
    base_price DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'THB',
    description TEXT,
    duration_minutes INTEGER,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### 5. **bookings** - ข้อมูลการจอง
```sql
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID REFERENCES users(id),
    sitter_id UUID REFERENCES pet_sitters(id),
    pet_id UUID REFERENCES pets(id),
    service_id UUID REFERENCES services(id),
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'rejected'
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    system_fee DECIMAL(10,2) NOT NULL,
    sitter_earnings DECIMAL(10,2) NOT NULL,
    owner_address TEXT,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    special_instructions TEXT,
    payment_status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'paid', 'refunded'
    payment_method VARCHAR(100),
    transaction_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 6. **reviews** - ระบบรีวิวและให้คะแนน
```sql
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES bookings(id),
    reviewer_id UUID REFERENCES users(id),
    sitter_id UUID REFERENCES pet_sitters(id),
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    is_visible BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### 7. **chat_messages** - ระบบแชท
```sql
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES bookings(id),
    sender_id UUID REFERENCES users(id),
    receiver_id UUID REFERENCES users(id),
    message TEXT NOT NULL,
    message_type VARCHAR(20) DEFAULT 'text', -- 'text', 'image', 'file'
    file_url VARCHAR(500),
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### 8. **gps_tracking** - ติดตามตำแหน่ง
```sql
CREATE TABLE gps_tracking (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sitter_id UUID REFERENCES pet_sitters(id),
    booking_id UUID REFERENCES bookings(id),
    latitude DECIMAL(10,8) NOT NULL,
    longitude DECIMAL(11,8) NOT NULL,
    accuracy DECIMAL(5,2),
    recorded_at TIMESTAMP DEFAULT NOW()
);
```

#### 9. **pet_medical_records** - ประวัติการรักษา
```sql
CREATE TABLE pet_medical_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pet_id UUID REFERENCES pets(id),
    record_type VARCHAR(100) NOT NULL, -- 'vaccine', 'checkup', 'treatment', 'illness'
    title VARCHAR(255) NOT NULL,
    description TEXT,
    veterinarian VARCHAR(255),
    clinic_name VARCHAR(255),
    visit_date TIMESTAMP NOT NULL,
    next_reminder_date TIMESTAMP,
    attachments JSONB, -- Array of {url, type, name}
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### 10. **pet_feeding_schedules** - ตารางการให้อาหาร
```sql
CREATE TABLE pet_feeding_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pet_id UUID REFERENCES pets(id),
    food_type VARCHAR(255),
    amount VARCHAR(100),
    feeding_time TIME NOT NULL,
    frequency VARCHAR(50), -- 'daily', 'twice_daily', 'custom'
    notes TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### 11. **expenses** - บันทึกรายรับ-รายจ่าย
```sql
CREATE TABLE expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    pet_id UUID REFERENCES pets(id),
    expense_type VARCHAR(100) NOT NULL, -- 'food', 'medical', 'grooming', 'sitting', 'other'
    amount DECIMAL(10,2) NOT NULL,
    description TEXT,
    expense_date TIMESTAMP NOT NULL,
    receipt_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### 12. **system_settings** - การตั้งค่าระบบ
```sql
CREATE TABLE system_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    setting_key VARCHAR(255) UNIQUE NOT NULL,
    setting_value JSONB NOT NULL,
    description TEXT,
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Indexes for Performance
```sql
-- สำหรับการค้นหาผู้ช่วยใกล้เคียง
CREATE INDEX idx_pet_sitters_location ON pet_sitters USING GIST (ll_to_earth(latitude, longitude));
CREATE INDEX idx_pet_sitters_availability ON pet_sitters(is_available, verification_status);

-- สำหรับการค้นหาการจอง
CREATE INDEX idx_bookings_status ON bookings(status, start_date);
CREATE INDEX idx_bookings_user ON bookings(owner_id, sitter_id);

-- สำหรับระบบแชท
CREATE INDEX idx_chat_messages_booking ON chat_messages(booking_id, created_at);

-- สำหรับ GPS tracking
CREATE INDEX idx_gps_tracking_sitter ON gps_tracking(sitter_id, recorded_at);
CREATE INDEX idx_gps_tracking_booking ON gps_tracking(booking_id, recorded_at);
```

---

## 📱 รายการหน้าจอทั้งหมด

### 🎨 Design System
- **UI Framework**: Shadcn UI
- **Styling**: Tailwind CSS
- **Responsive**: Mobile-first design
- **Icons**: Lucide React
- **Charts**: Recharts

### 📋 หน้าจอผู้ใช้ทั่วไป (Pet Owner)

#### 1. **Authentication & Onboarding**
- [`/login`](src/app/login/page.tsx) - หน้าเข้าสู่ระบบ
- [`/register`](src/app/register/page.tsx) - หน้าสมัครสมาชิก
- [`/onboarding`](src/app/onboarding/page.tsx) - แนะนำการใช้งานระบบ

#### 2. **Dashboard & Navigation**
- [`/dashboard`](src/app/dashboard/page.tsx) - แดชบอร์ดหลัก
  - สถิติการใช้บริการ
  - การจองที่ใกล้ถึง
  - แจ้งเตือนสำคัญ
  - สัตว์เลี้ยงที่ต้องดูแล

#### 3. **Pet Management**
- [`/pets`](src/app/pets/page.tsx) - รายการสัตว์เลี้ยง
- [`/pets/create`](src/app/pets/create/page.tsx) - เพิ่มสัตว์เลี้ยงใหม่
- [`/pets/[id]`](src/app/pets/[id]/page.tsx) - รายละเอียดสัตว์เลี้ยง
  - ข้อมูลพื้นฐาน
  - พฤติกรรมและข้อควรระวัง
  - ประวัติการรักษา
  - ตารางการให้อาหาร
  - เอกสาร PDF

#### 4. **Pet Sitter Discovery**
- [`/sitters`](src/app/sitters/page.tsx) - ค้นหาผู้ช่วยดูแล
  - แผนที่แสดงตำแหน่ง
  - ตัวกรองตามระยะทาง, ประเภทสัตว์, ราคา
  - การจัดเรียงตามคะแนน, ระยะทาง
- [`/sitters/[id]`](src/app/sitters/[id]/page.tsx) - โปรไฟล์ผู้ช่วย
  - ข้อมูลส่วนตัว
  - บริการที่ให้
  - รีวิวจากผู้ใช้
  - ระยะทางจากผู้ใช้
  - ปุ่มติดต่อ/จอง

#### 5. **Booking & Payment**
- [`/bookings/create`](src/app/bookings/create/page.tsx) - สร้างคำขอจอง
  - เลือกสัตว์เลี้ยง
  - เลือกบริการ
  - ระบุวันเวลา
  - ระบุสถานที่
  - คำนวณราคาอัตโนมัติ
- [`/bookings`](src/app/bookings/page.tsx) - รายการการจอง
- [`/bookings/[id]`](src/app/bookings/[id]/page.tsx) - รายละเอียดการจอง
  - สถานะการจอง
  - การชำระเงิน
  - การแชท
  - การติดตาม GPS
  - ยกเลิกการจอง

#### 6. **Communication**
- [`/chat`](src/app/chat/page.tsx) - รายการแชททั้งหมด
- [`/chat/[bookingId]`](src/app/chat/[bookingId]/page.tsx) - หน้าแชทรายการจอง
  - ข้อความเรียลไทม์
  - ส่งรูปภาพ/ไฟล์
  - สถานะการอ่าน

#### 7. **Medical & Care Records**
- [`/pets/[id]/medical`](src/app/pets/[id]/medical/page.tsx) - ประวัติการรักษา
  - บันทึกการพบแพทย์
  - ประวัติการฉีดวัคซีน
  - อาการป่วยเบื้องต้น
  - การตั้งเตือน
- [`/pets/[id]/feeding`](src/app/pets/[id]/feeding/page.tsx) - ตารางการให้อาหาร
  - เวลาให้อาหาร
  - ปริมาณอาหาร
  - ประเภทอาหาร

#### 8. **Finance & Reports**
- [`/expenses`](src/app/expenses/page.tsx) - บันทึกรายรับ-รายจ่าย
  - เพิ่มรายการค่าใช้จ่าย
  - หมวดหมู่ค่าใช้จ่าย
  - อัปโหลดใบเสร็จ
- [`/reports`](src/app/reports/page.tsx) - รายงานสรุป
  - ส่งออกข้อมูลสัตว์เลี้ยง PDF
  - สถิติค่าใช้จ่าย
  - ประวัติการใช้บริการ

#### 9. **Profile & Settings**
- [`/profile`](src/app/profile/page.tsx) - ข้อมูลส่วนตัว
  - แก้ไขโปรไฟล์
  - เปลี่ยนรหัสผ่าน
  - การตั้งค่าการแจ้งเตือน
- [`/notifications`](src/app/notifications/page.tsx) - การแจ้งเตือน

### 👨‍💼 หน้าจอผู้ช่วยดูแล (Pet Sitter)

#### 1. **Sitter Dashboard**
- [`/sitter/dashboard`](src/app/sitter/dashboard/page.tsx) - แดชบอร์ดผู้ช่วย
  - สถิติรายได้
  - จำนวนงานที่เสร็จ
  - คะแนนรีวิวเฉลี่ย
  - งานที่ใกล้ถึง

#### 2. **Profile Management**
- [`/sitter/profile`](src/app/sitter/profile/page.tsx) - จัดการโปรไฟล์
  - ข้อมูลส่วนตัว
  - ประวัติการทำงาน
  - ทักษะพิเศษ
  - อัปโหลดเอกสารยืนยันตัวตน
- [`/sitter/services`](src/app/sitter/services/page.tsx) - จัดการบริการ
  - เพิ่ม/แก้ไขบริการ
  - ตั้งราคาตามประเภท
  - ตั้งค่าสถานะความพร้อม

#### 3. **Service Area**
- [`/sitter/area`](src/app/sitter/area/page.tsx) - พื้นที่ให้บริการ
  - กำหนดรัศมีให้บริการ
  - แสดงพื้นที่บนแผนที่

#### 4. **Booking Management**
- [`/sitter/bookings`](src/app/sitter/bookings/page.tsx) - จัดการการจอง
  - คำขอจองใหม่
  - ยืนยันหรือปฏิเสธการจอง
  - ดูรายละเอียดสัตว์เลี้ยง
- [`/sitter/bookings/[id]`](src/app/sitter/bookings/[id]/page.tsx) - รายละเอียดงาน
  - พฤติกรรมและข้อควรระวัง
  - เริ่มงาน/จบงาน
  - บันทึกรายงานการดูแล
  - อัปโหลดรูปภาพ/วิดีโอ

#### 5. **Communication**
- [`/sitter/chat`](src/app/sitter/chat/page.tsx) - ระบบแชท
- [`/sitter/chat/[bookingId]`](src/app/sitter/chat/[bookingId]/page.tsx) - แชทรายการจอง

#### 6. **Earnings & Finance**
- [`/sitter/earnings`](src/app/sitter/earnings/page.tsx) - รายได้
  - สถิติรายได้
  - ประวัติการจ่ายเงิน
  - แจ้งถอนเงิน
- [`/sitter/reviews`](src/app/sitter/reviews/page.tsx) - รีวิวจากลูกค้า

### 🔧 หน้าจอผู้ดูแลระบบ (Admin)

#### 1. **Admin Dashboard**
- [`/admin/dashboard`](src/app/admin/dashboard/page.tsx) - แดชบอร์ดผู้ดูแลระบบ
  - สถิติผู้ใช้ทั้งหมด
  - สถิติการจอง
  - รายได้รวมของระบบ
  - ผู้ช่วยรอการอนุมัติ

#### 2. **User Management**
- [`/admin/users`](src/app/admin/users/page.tsx) - จัดการผู้ใช้
  - รายชื่อผู้ใช้ทั้งหมด
  - ตรวจสอบโปรไฟล์
  - เปลี่ยนสถานะการใช้งาน
- [`/admin/verifications`](src/app/admin/verifications/page.tsx) - ตรวจสอบเอกสาร
  - อนุมัติผู้ช่วยใหม่
  - ตรวจสอบเอกสาร
  - อนุมัติ/ปฏิเสธ

#### 3. **Content Management**
- [`/admin/pets`](src/app/admin/pets/page.tsx) - จัดการข้อมูลสัตว์เลี้ยง
- [`/admin/bookings`](src/app/admin/bookings/page.tsx) - จัดการการจอง
- [`/admin/reviews`](src/app/admin/reviews/page.tsx) - จัดการรีวิวและรายงานปัญหา

#### 4. **Finance Management**
- [`/admin/finance`](src/app/admin/finance/page.tsx) - การเงิน
  - ตรวจสอบการโอนเงิน
  - อนุมัติการจ่ายเงิน
  - ประวัติการจ่ายเงิน
  - ค่าธรรมเนียมระบบ

#### 5. **System Settings**
- [`/admin/settings`](src/app/admin/settings/page.tsx) - ตั้งค่าระบบ
  - กำหนดช่วงราคามาตรฐาน (Min-Max)
  - ตั้งค่าค่าธรรมเนียม
  - การตั้งค่าการแจ้งเตือน
  - การสำรองข้อมูล

---

## 🔌 API Endpoints

### 📡 Authentication APIs
```typescript
// POST /api/auth/register
{
  "email": "string",
  "password": "string",
  "fullName": "string",
  "phone": "string",
  "role": "owner" | "sitter"
}

// POST /api/auth/login
{
  "email": "string",
  "password": "string"
}

// POST /api/auth/logout
// GET  /api/auth/me
// PUT  /api/auth/profile
```

### 🐾 Pet Management APIs
```typescript
// GET    /api/pets
// GET    /api/pets/:id
// POST   /api/pets
{
  "name": "string",
  "species": "string",
  "breed": "string",
  "gender": "male" | "female",
  "ageYears": "number",
  "ageMonths": "number",
  "weightKg": "number",
  "behaviorNotes": "string",
  "specialNotes": "string"
}
// PUT    /api/pets/:id
// DELETE /api/pets/:id

// Medical Records
// GET    /api/pets/:petId/medical-records
// POST   /api/pets/:petId/medical-records
// GET    /api/pets/:petId/feeding-schedules
// POST   /api/pets/:petId/feeding-schedules
```

### 👨‍💼 Pet Sitter APIs
```typescript
// GET    /api/sitters
// Query params: latitude, longitude, radius, petType, serviceType, minRating
// GET    /api/sitters/:id
// GET    /api/sitters/:id/reviews
// GET    /api/sitters/:id/services

// Sitter Profile (for sitters)
// GET    /api/sitter/profile
// PUT    /api/sitter/profile
// POST   /api/sitter/services
// PUT    /api/sitter/services/:id
// DELETE /api/sitter/services/:id
// POST   /api/sitter/verification-documents
```

### 📅 Booking APIs
```typescript
// GET    /api/bookings
// Query params: status, page, limit
// GET    /api/bookings/:id
// POST   /api/bookings
{
  "sitterId": "uuid",
  "petId": "uuid",
  "serviceId": "uuid",
  "startDate": "ISO timestamp",
  "endDate": "ISO timestamp",
  "specialInstructions": "string"
}
// PUT    /api/bookings/:id/status
{
  "status": "confirmed" | "rejected" | "in_progress" | "completed" | "cancelled"
}
// POST   /api/bookings/:id/payment
// GET    /api/bookings/:id/gps-tracking
```

### 💬 Chat APIs
```typescript
// GET    /api/chat/:bookingId/messages
// POST   /api/chat/:bookingId/messages
{
  "message": "string",
  "messageType": "text" | "image" | "file",
  "fileUrl": "string"
}
// GET    /api/chat/unread-count
// PUT    /api/chat/messages/:id/read
```

### 📍 GPS Tracking APIs
```typescript
// POST   /api/gps-tracking
{
  "bookingId": "uuid",
  "latitude": "number",
  "longitude": "number",
  "accuracy": "number"
}
// GET    /api/gps-tracking/:bookingId
// Query params: startTime, endTime
```

### 💰 Payment APIs
```typescript
// POST   /api/payments/process
{
  "bookingId": "uuid",
  "paymentMethod": "credit_card" | "promptpay" | "bank_transfer",
  "paymentDetails": "object"
}
// GET    /api/payments/history
// POST   /api/payments/withdraw
{
  "amount": "number",
  "bankAccount": "string"
}
```

### 📊 Analytics APIs
```typescript
// GET    /api/analytics/dashboard
// GET    /api/analytics/earnings
// GET    /api/analytics/booking-stats
// GET    /api/analytics/user-growth
```

### 🔧 Admin APIs
```typescript
// GET    /api/admin/users
// PUT    /api/admin/users/:id/status
// GET    /api/admin/verifications
// PUT    /api/admin/verifications/:id/status
// GET    /api/admin/bookings
// GET    /api/admin/payments
// PUT    /api/admin/payments/:id/approve
// GET    /api/admin/settings
// PUT    /api/admin/settings
```

---

## 🔄 Workflow ทั้งหมด

### 1. **Workflow การสมัครและยืนยันตัวตนผู้ช่วย**
```mermaid
graph TD
    A[ผู้ใช้สมัครเป็น Pet Sitter] --> B[กรอกข้อมูลพื้นฐาน]
    B --> C[อัปโหลดเอกสารยืนยันตัวตน]
    C --> D[รอ Admin ตรวจสอบ]
    D --> E{Admin อนุมัติ?}
    E -->|ใช่| F[สถานะเปลี่ยนเป็น Verified]
    E -->|ไม่| G[สถานะ Rejected + แจ้งเหตุผล]
    F --> H[ผู้ช่วยสามารถรับงานได้]
```

### 2. **Workflow การจับคู่ผู้ช่วย (Matching Engine)**
```mermaid
graph TD
    A[ผู้ใช้ค้นหาผู้ช่วย] --> B[ระบุตำแหน่งและตัวกรอง]
    B --> C[Matching Engine ประมวลผล]
    C --> D[คำนวณระยะทาง]
    C --> E[ตรวจสอบความพร้อม]
    C --> F[เปรียบเทียบทักษะและประเภทสัตว์]
    C --> G[เรียงลำดับตามคะแนนรีวิว]
    D --> H[แสดงผลลัพธ์ที่เหมาะสม]
    E --> H
    F --> H
    G --> H
    H --> I[ผู้ใช้เลือกผู้ช่วย]
```

### 3. **Workflow การจองและชำระเงิน**
```mermaid
graph TD
    A[ผู้ใช้ส่งคำขอจอง] --> B[ระบบคำนวณราคา]
    B --> C[แจ้งเตือนผู้ช่วย]
    C --> D{ผู้ช่วยตอบรับ?}
    D -->|ภายใน 24 ชม.| E[สถานะ: Confirmed]
    D -->|ไม่ตอบรับ| F[สถานะ: Rejected]
    D -->|ปฏิเสธ| F
    E --> G[ผู้ใช้ชำระเงิน]
    G --> H{Payment Gateway}
    H -->|สำเร็จ| I[สถานะ: Paid]
    H -->|ล้มเหลว| J[แจ้งเตือนให้ชำระใหม่]
    I --> K[เริ่มให้บริการ]
```

### 4. **Workflow การให้บริการ (Real-time)**
```mermaid
graph TD
    A[ถึงเวลานัดหมาย] --> B[ผู้ช่วยกด "เริ่มงาน"]
    B --> C[เปิด GPS Tracking]
    C --> D[บันทึกกิจกรรมการดูแล]
    D --> E[ส่งรูปภาพ/วิดีโอ]
    E --> F[แชทกับเจ้าของสัตว์]
    F --> G[เสร็จสิ้นการดูแล]
    G --> H[ผู้ช่วยกด "จบงาน"]
    H --> I[ส่งรายงานการดูแล]
    I --> J[เจ้าของให้คะแนนและรีวิว]
```

### 5. **Workflow การจ่ายเงินให้ผู้ช่วย**
```mermaid
graph TD
    A[งานเสร็จสิ้น] --> B[ระบบคำนวณรายได้สุทธิ]
    B --> C[หักค่าธรรมเนียมระบบ]
    C --> D[รอ Admin อนุมัติจ่ายเงิน]
    D --> E[Admin ตรวจสอบ]
    E --> F{อนุมัติ?}
    F -->|ใช่| G[โอนเงินเข้าบัญชีผู้ช่วย]
    F -->|ไม่| H[ระงับการจ่ายเงิน]
    G --> I[ส่งใบเสร็จรับเงิน]
```

### 6. **Workflow การแจ้งเตือนอัตโนมัติ**
```mermaid
graph TD
    A[เหตุการณ์เกิดขึ้น] --> B[ระบบตรวจจับ]
    B --> C{ประเภทเหตุการณ์}
    C -->|จองใหม่| D[แจ้งเตือนผู้ช่วย]
    C -->|การจองถูกตอบรับ| E[แจ้งเตือนเจ้าของ]
    C -->|เวลาให้อาหาร| F[แจ้งเตือนทั้งสองฝ่าย]
    C -->|GPS ออกนอกพื้นที่| G[แจ้งเตือนเจ้าของ]
    C -->|คำขอจองครบ 24 ชม.| H[แจ้งเตือนอัตโนมัติ]
    D --> I[ส่งผ่าน Socket.io]
    E --> I
    F --> I
    G --> I
    H --> I
```

---

## 🛠️ เทคโนโลยีที่ใช้

### 🏗️ Frontend & Backend
- **Framework**: [Next.js 15](https://nextjs.org/) (Fullstack React Framework)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Architecture**: App Router with Server Components

### 🎨 UI/UX
- **Component Library**: [Shadcn UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts**: [Recharts](https://recharts.org/)
- **PDF Export**: [React PDF](https://react-pdf.org/)

### 🗄️ Database & Storage
- **Database**: [PostgreSQL](https://www.postgresql.org/) (Local)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Migrations**: Prisma Migrate
- **Image Storage**: [Cloudinary](https://cloudinary.com/)
- **File Upload**: [UploadThing](https://uploadthing.com/)

### ⚡ Real-time & Communication
- **Real-time Engine**: [Socket.io](https://socket.io/)
- **WebSockets**: สำหรับแชทและการแจ้งเตือน
- **Push Notifications**: [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)

### 📍 Maps & Location
- **Maps API**: [Google Maps API](https://developers.google.com/maps)
- **Geocoding**: แปลงที่อยู่เป็นพิกัด
- **Distance Matrix**: คำนวณระยะทาง
- **GPS Tracking**: Real-time location updates

### 💳 Payment & Finance
- **Payment Gateway**: [Stripe](https://stripe.com/) / [Omise](https://www.omise.co/)
- **Currency**: THB (Thai Baht)
- **Tax Calculation**: อัตโนมัติ
- **Invoices**: สร้างใบเสร็จอัตโนมัติ

### 🔐 Authentication & Security
- **Auth**: [NextAuth.js](https://next-auth.js.org/)
- **Password Hashing**: [bcrypt](https://www.npmjs.com/package/bcrypt)
- **JWT Tokens**: สำหรับ API authentication
- **Rate Limiting**: [Upstash](https://upstash.com/)
- **Validation**: [Zod](https://zod.dev/)

### 📊 Analytics & Monitoring
- **Analytics**: [Google Analytics 4](https://analytics.google.com/)
- **Error Tracking**: [Sentry](https://sentry.io/)
- **Performance**: [Next.js Analytics](https://nextjs.org/analytics)
- **Logging**: [Winston](https://github.com/winstonjs/winston)

### 🚀 Deployment & DevOps
- **Platform**: [Vercel](https://vercel.com/) (Recommended)
- **CI/CD**: GitHub Actions
- **Environment Variables**: Vercel Environment
- **Monitoring**: Vercel Analytics

### 🧪 Testing
- **Unit Tests**: [Jest](https://jestjs.io/)
- **Component Tests**: [React Testing Library](https://testing-library.com/)
- **E2E Tests**: [Playwright](https://playwright.dev/)
- **API Tests**: [Postman](https://www.postman.com/)

---

## 📁 โครงสร้างไฟล์

```
petmatchpro/
├── .github/                          # GitHub configuration
│   └── workflows/
│       └── ci-cd.yml                 # CI/CD pipeline
├── prisma/                           # Database schema
│   ├── schema.prisma                 # Prisma schema
│   └── migrations/                   # Database migrations
├── public/                           # Static assets
│   ├── icons/                        # App icons
│   ├── images/                       # Public images
│   └── uploads/                      # Temporary uploads
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (auth)/                   # Authentication routes
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (main)/                   # Main app routes
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── pets/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx
│   │   │   │       ├── medical/
│   │   │   │       │   └── page.tsx
│   │   │   │       └── feeding/
│   │   │   │           └── page.tsx
│   │   │   ├── sitters/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   ├── bookings/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   ├── chat/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [bookingId]/
│   │   │   │       └── page.tsx
│   │   │   ├── profile/
│   │   │   │   └── page.tsx
│   │   │   ├── expenses/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (sitter)/                 # Sitter routes
│   │   │   ├── sitter/
│   │   │   │   ├── dashboard/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── profile/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── services/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── bookings/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── [id]/
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── chat/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── earnings/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   └── layout.tsx
│   │   ├── (admin)/                  # Admin routes
│   │   │   ├── admin/
│   │   │   │   ├── dashboard/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── users/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── verifications/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── bookings/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── finance/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── settings/
│   │   │   │       └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── api/                      # API Routes
│   │   │   ├── auth/
│   │   │   │   ├── login/route.ts
│   │   │   │   ├── register/route.ts
│   │   │   │   └── logout/route.ts
│   │   │   ├── pets/
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts
│   │   │   ├── sitters/
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts
│   │   │   ├── bookings/
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts
│   │   │   ├── chat/
│   │   │   │   └── [bookingId]/
│   │   │   │       └── route.ts
│   │   │   └── webhooks/
│   │   │       └── payment/route.ts
│   │   ├── globals.css               # Global styles
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Landing page
│   ├── components/                   # React Components
│   │   ├── ui/                       # UI Components (Shadcn)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ...
│   │   ├── layout/                   # Layout components
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── sidebar.tsx
│   │   │   └── navigation.tsx
│   │   ├── common/                   # Common components
│   │   │   ├── loading-spinner.tsx
│   │   │   ├── error-boundary.tsx
│   │   │   ├── empty-state.tsx
│   │   │   └── success-toast.tsx
│   │   ├── pet/                      # Pet related components
│   │   │   ├── pet-card.tsx
│   │   │   ├── pet-form.tsx
│   │   │   ├── medical-record-form.tsx
│   │   │   └── feeding-schedule-form.tsx
│   │   ├── sitter/                   # Sitter related components
│   │   │   ├── sitter-card.tsx
│   │   │   ├── sitter-profile.tsx
│   │   │   ├── service-card.tsx
│   │   │   └── review-card.tsx
│   │   ├── booking/                  # Booking components
│   │   │   ├── booking-form.tsx
│   │   │   ├── booking-status-badge.tsx
│   │   │   ├── payment-form.tsx
│   │   │   └── booking-calendar.tsx
│   │   ├── chat/                     # Chat components
│   │   │   ├── chat-window.tsx
│   │   │   ├── message-list.tsx
│   │   │   └── message-input.tsx
│   │   ├── map/                      # Map components
│   │   │   ├── map-view.tsx
│   │   │   ├── location-picker.tsx
│   │   │   └── gps-tracker.tsx
│   │   └── dashboard/                  # Dashboard components
│   │       ├── stats-card.tsx
│   │       ├── chart.tsx
│   │       └── activity-feed.tsx
│   ├── lib/                          # Utilities & Libraries
│   │   ├── utils.ts                  # Utility functions
│   │   ├── prisma.ts                 # Prisma client
│   │   ├── auth.ts                   # Authentication
│   │   ├── socket.ts                 # Socket.io client
│   │   ├── cloudinary.ts             # Cloudinary config
│   │   ├── maps.ts                   # Google Maps API
│   │   └── payment.ts                # Payment processing
│   ├── hooks/                        # Custom React hooks
│   │   ├── use-auth.ts
│   │   ├── use-booking.ts
│   │   ├── use-chat.ts
│   │   ├── use-location.ts
│   │   └── use-toast.ts
│   ├── types/                        # TypeScript types
│   │   ├── index.ts
│   │   ├── pet.ts
│   │   ├── user.ts
│   │   ├── booking.ts
│   │   └── chat.ts
│   ├── constants/                    # Constants & Config
│   │   ├── routes.ts
│   │   ├── prices.ts
│   │   └── validation.ts
│   └── middleware.ts                 # Next.js middleware
├── .env.local                        # Environment variables
├── .env.example                      # Environment example
├── next.config.ts                    # Next.js config
├── tailwind.config.ts                # Tailwind config
├── components.json                   # Shadcn config
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
└── README.md                         # Project documentation
```

---

## 📋 ฟีเจอร์เสริม (Future Enhancements)

### 🤖 AI & Machine Learning
- **AI Matching Algorithm**: ใช้ Machine Learning เพื่อปรับปรุงการจับคู่
- **Predictive Analytics**: ทำนายความต้องการใช้บริการ
- **Smart Recommendations**: แนะนำผู้ช่วยตามประวัติ

### 🌐 Advanced Features
- **Video Calling**: สำหรับ consult ก่อนจอง
- **IoT Integration**: เชื่อมต่ออุปกรณ์ติดตามสุขภาพสัตว์เลี้ยง
- **Blockchain**: บันทึกธุรกรรมที่โปร่งใส
- **Multi-language**: รองรับภาษาไทย, อังกฤษ, จีน

### 📱 Mobile App
- **React Native**: แอปพลิเคชันมือถือ iOS/Android
- **Push Notifications**: แจ้งเตือนผ่านมือถือ
- **Offline Mode**: ทำงานได้แม้ไม่มีอินเทอร์เน็ต

---

## 🚀 การติดตั้งและเริ่มต้นใช้งาน

### ความต้องการระบบ
- **Node.js**: v18.17 หรือสูงกว่า
- **PostgreSQL**: v14 หรือสูงกว่า
- **npm** หรือ **yarn**

### ขั้นตอนการติดตั้ง
```bash
# 1. Clone repository
git clone https://github.com/yourusername/petmatchpro.git
cd petmatchpro

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env.local
# แก้ไข .env.local ด้วยคีย์ที่ถูกต้อง

# 4. Setup database
npx prisma generate
npx prisma migrate dev

# 5. Run development server
npm run dev

# 6. Run production build
npm run build
npm start
```

### Environment Variables
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/petmatchpro"

# Authentication
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Google Maps
GOOGLE_MAPS_API_KEY="your-google-maps-key"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Socket.io
SOCKET_IO_URL="http://localhost:3000"

# Payment
STRIPE_SECRET_KEY="your-stripe-secret-key"
STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"

# Firebase (Notifications)
FIREBASE_PROJECT_ID="your-project-id"
FIREBASE_CLIENT_EMAIL="your-client-email"
FIREBASE_PRIVATE_KEY="your-private-key"
```

---

## 👥 ทีมพัฒนา

- **Project Manager**: [ชื่อ]
- **Frontend Developer**: [ชื่อ]
- **Backend Developer**: [ชื่อ]
- **UI/UX Designer**: [ชื่อ]
- **QA Engineer**: [ชื่อ]

---

## 📄 เอกสารอ้างอิง

- [Next.js Documentation](https://nextjs.org/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Socket.io Documentation](https://socket.io/docs/v4/)
- [Google Maps API Documentation](https://developers.google.com/maps/documentation)

---

## 📞 การติดต่อสนับสนุน

- **Email**: support@petmatchpro.com
- **โทรศัพท์**: 02-XXX-XXXX
- **เวลาทำการ**: จันทร์-ศุกร์ 9:00-18:00

---

**หมายเหตุ**: เอกสารนี้เป็นเวอร์ชัน 1.0 และอาจมีการปรับปรุงตามความเหมาะสมในอนาคต

---

<div align="center">
  <p>สร้างด้วย ❤️ สำหรับคนรักสัตว์เลี้ยง</p>
  <p><strong>PetMatchPro</strong> - แอปพลิเคชันบริหารจัดการและจับคู่ผู้ดูแลสัตว์เลี้ยงอัจฉริยะ</p>
</div>
