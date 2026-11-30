# 🏥 SwasthyaSetu – Digital Health Record Management System

A digital healthcare platform designed to simplify health record management for migrant workers in Kerala.

SwasthyaSetu provides a centralized platform where migrants can manage their health information and doctors can securely access authorized medical records through QR-based functionality.

---

## ✨ Key Features

- **Migrant Portal:** Manage and access personal digital health records.
- **Doctor Portal:** Access authorized patient health information through QR code scanning.
- **Admin Dashboard:** Manage users and oversee platform operations.
- **Secure Authentication:** JWT-based authentication and password hashing.
- **Aadhaar OTP Verification:** Identity verification through OTP.
- **QR Code Integration:** Generate QR codes for convenient health record access.
- **Digital Health Records:** Maintain healthcare information digitally.
- **PDF Export:** Export health records in PDF format.

## 👥 User Roles

| Role | Responsibilities |
|---|---|
| Migrant | Manage personal health records |
| Doctor | Access authorized patient records |
| Admin | Manage users and platform operations |

## 🛠️ Technology Stack

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- QRCode

**Frontend**
- React
- Axios

**Development Tools**
- Git and GitHub
- Postman
- VS Code
- Nodemon

## 🏗️ Project Architecture

The application follows a frontend-backend architecture.

```text
             SwasthyaSetu
                  |
          +-------+-------+
          |               |
       Frontend         Backend
        React         Node.js
          |           Express.js
          |               |
        Axios          APIs
          |               |
          +-------+-------+
                  |
               MongoDB
               Mongoose
```

## 📁 Project Structure

```text
SwasthyaSetu/
│
├── backend3/
│   ├── src/
│   │   └── index.js
│   ├── package.json
│   └── ...
│
├── react3/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/archipriya03/swasthya-setu.git
```

```bash
cd swasthya-setu
```

### 2. Backend Setup

```bash
cd backend3
npm install
```

Configure the required environment variables in a `.env` file according to the backend configuration.

Start the development server:

```bash
npm run dev
```

For production:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd react3
npm install
```

Start the frontend using the development script defined in its `package.json`.

## 🔐 Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected access to application resources.
- QR-based access to authorized health information.

## 🚀 Future Enhancements

- Improved healthcare analytics.
- Enhanced patient record management.
- Additional healthcare integrations.
- Improved accessibility and user experience.

## 👩‍💻 Contributors

**Archi Priya**

GitHub: [@archipriya03](https://github.com/archipriya03)

---

⭐ If you find this project interesting, consider giving the repository a star!

**SwasthyaSetu – Connecting People to Better Healthcare.**
