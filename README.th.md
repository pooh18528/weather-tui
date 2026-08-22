<div align="center">

# 🌤️ weather-tui

**แอปดูอากาศบน Terminal ขับเคลื่อนด้วย Open-Meteo — ไม่ต้องใช้ API key**

[English](README.md) | [ภาษาไทย](README.th.md)

![screenshot](img/Screenshot%202026-08-22%20152022.png)

</div>

---

## ✨ ฟีเจอร์

- แสดงอุณหภูมิปัจจุบันเป็นตัวเลขใหญ่แบบ block digit
- กราฟ sparkline อุณหภูมิ 24 ชั่วโมง + แถบโอกาสฝนตก
- พยากรณ์ 3 วันพร้อมแถบช่วงอุณหภูมิต่ำสุด/สูงสุด
- ค้นหาเมืองได้ทุกที่ในโลก (กด `/`)
- รีเฟรชอัตโนมัติทุก 10 นาที (สลับได้ด้วย `a`)
- โหมดข้อความธรรมดาสำหรับใช้ใน script (`--once`)

## 📦 การติดตั้ง

ต้องมี Node.js เวอร์ชัน 18 ขึ้นไป

```sh
git clone https://github.com/pooh18528/weather-tui.git
cd weather-tui
npm install
npm link   # ถ้าต้องการให้คำสั่ง weather-tui ใช้ได้ทุกที่
```

## 🚀 การใช้งาน

```sh
weather-tui              # เปิด TUI (ค่าเริ่มต้น: Bangkok)
weather-tui Tokyo        # เริ่มที่เมืองอื่น
weather-tui Paris --once # แสดงผลครั้งเดียวแล้วออก
```

## ⌨️ ปุ่มลัด

| ปุ่ม | หน้าที่ |
| --- | ------ |
| `r` | รีเฟรช |
| `a` | เปิด/ปิดรีเฟรชอัตโนมัติ |
| `/` | เปลี่ยนเมือง |
| `q` | ออก |

## 📄 License

MIT
