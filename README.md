# Zentickets – React Version

A modern ticket management web application built with **React**, **Tailwind CSS**, and **Framer Motion**.  
Allows users to create, track, update, and delete tickets with a clean and responsive interface.

---

## 🛠 Libraries & Frameworks Used

- **React 18** – frontend framework
- **React Router v6** – routing & protected routes
- **Tailwind CSS** – styling, dark/light theme support
- **Framer Motion** – animations for UI elements
- **React Hot Toast** – inline feedback and notifications
- **Lucide React** – icons
- **LocalStorage** – mock authentication & session management

---

## 🚀 Features Implemented

1. **Landing Page**
   - Hero section with wavy SVG background
   - Decorative circles and card-style feature sections
   - Fully responsive design
   - Max-width: 1440px, centered layout
   - Call-to-action buttons: "Login" & "Get Started"

2. **Authentication**
   - Login and Signup pages in one switchable component
   - Form validation with inline error messages
   - Toast notifications for feedback
   - Mock authentication using `localStorage` (`ticketapp_session` token)
   - Redirects to Dashboard/Tickets on success

3. **Dashboard**
   - Summary statistics: total tickets, open tickets, closed tickets
   - Responsive card layout with consistent design
   - Protected route (requires session token)

4. **Ticket Management**
   - Create, Read, Update, Delete tickets
   - Real-time form validation
   - Status color-coded (Open = Green, In Progress = Amber, Closed = Gray)
   - Toast notifications on success/error
   - Editable ticket form

5. **Protected Routes & Logout**
   - Dashboard and Tickets pages accessible only if logged in
   - Logout clears session and redirects to login
   - Unauthorized access redirects to `/auth/login`

---

## 📂 Project Structure

```
src/
├── assets/          # Static assets (images, icons)
├── components/      # Reusable UI components
├── Layouts/        # Layout components and route protection
├── pages/          # Main page components
└── utils/          # Utility functions and helpers
```

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Vortex105/ticket-management
   cd ticketapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the app running

---

## 📝 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

---

## 🔒 Environment Variables

No environment variables are required as the app uses localStorage for data persistence.

---

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px and above)
- Tablet (768px to 1023px)
- Mobile (320px to 767px)

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 👤 Author

Seseshe

Created as part of the HNG Internship program.


