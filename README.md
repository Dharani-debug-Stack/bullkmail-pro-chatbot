# 📧 Bulk Mail Sender – Automated Email Tool

This project is a **Bulk Mail Sender Application** that allows users to send personalized emails to multiple recipients at once — either by entering email addresses manually or by uploading an **Excel/CSV file**.

---

## 🚀 Overview

The app helps automate email campaigns, announcements, or updates with ease.  
It can handle hundreds of recipients and supports dynamic content insertion (like name, subject, or custom message).

---

## 🌐 Live URL
🔗 **https://bulkmail-pro-frontend.vercel.app/**  
🔗 **https://bullkmail-pro-chatbot-4.onrender.com** (Backend Api)

---

## ⚙️ Tech Stack

- **Frontend:** React + Tailwind CSS  
- **Backend:** Node.js + Express.js  
- **Mailing Service:** Nodemailer  
- **File Handling:** XLSX / CSV Parser  
- **Database (optional):** MongoDB  
- **Deployment:** Vercel (Frontend) + Render (Backend)

---

## ✨ Features

### 📨 Direct Bulk Mail
- Enter multiple email addresses separated by commas.  
- Add a common subject and message.  
- Instantly send all emails in one click.

### 📊 Bulk Mail via Excel/CSV
- Upload an Excel/CSV file containing recipient emails (and optionally names).  
- Automatically reads and sends personalized messages.  
- Supports large lists efficiently.

### 🧩 Other Highlights
- Customizable subject & message body  
- Secure mailing using Gmail/SMTP credentials  
- Error handling for invalid addresses  
- Email sending progress feedback  
- Fully responsive UI  

---

## 📄 Excel / CSV File Format

**Example:**
| name | email              | subject             | message                  |
|------|--------------------|---------------------|---------------------------|
| Nia  | nia@gmail.com      | Welcome to Clevr!   | Thank you for joining...  |
| Ravi | ravi123@gmail.com  | Offer for You!      | Don’t miss our new deals. |

👉 Save the sheet as `.xlsx` or `.csv` before uploading.

---

## ⚙️ Backend API Endpoints

| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/api/send-mail` | Send bulk mail manually |
| POST | `/api/upload-mail` | Send bulk mail using Excel/CSV file |

**Example Payload (Manual Bulk Mail):**
```json
{
  "emails": ["user1@gmail.com", "user2@gmail.com"],
  "subject": "Special Offer",
  "message": "Get 50% off on your next order!"
}
