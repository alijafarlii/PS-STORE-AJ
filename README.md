# 🎮 PS STORE.AJ

A modern full-stack PlayStation game store built with React,
Django and Django REST Framework.

## Overview

PS STORE.AJ is a responsive e-commerce project designed
for browsing PlayStation games, managing wishlists,
shopping carts and placing test orders.

All game data is managed dynamically through the Django
administration panel and delivered through a REST API.

## Features

- Dynamic game catalog
- PS5 and PS4 categories
- Exclusive offers and discounts
- Game search, filtering and sorting
- Detailed game pages
- Shopping cart
- Wishlist system
- JWT authentication
- Persistent login sessions
- User account dashboard
- Checkout system
- Order history and tracking
- Stock management
- Django administration panel
- Responsive mobile design
- Loading skeletons
- Error handling
- Custom 404 page
- API rate limiting
- Lazy loading
- React code splitting
- Performance optimization

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- CSS3
- React Router
- React Icons
- React Hot Toast
- Context API

### Backend

- Python
- Django
- Django REST Framework
- Simple JWT
- Django CORS Headers
- Python Decouple
- Pillow

### Database

- SQLite

## Project Structure

```text
PS-STORE-AJ/
├── backend/
│   ├── accounts/
│   ├── config/
│   ├── games/
│   ├── orders/
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   └── config/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation

### Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a .env file inside the backend directory
with the required environment variables.

Generate a unique Django secret key locally.

Required variables:

- SECRET_KEY
- DEBUG
- ALLOWED_HOSTS
- CORS_ALLOWED_ORIGINS
- AUTH_ALLOWED_ORIGINS
- AUTH_COOKIE_SECURE

Run migrations:

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

Start the backend:

```bash
python manage.py runserver
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Local URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- Admin: http://localhost:8000/admin/
- API: http://localhost:8000/api/

## Production Build

```bash
cd frontend
npm run build
npm run preview
```

## Security

- Environment variables
- JWT authentication
- HttpOnly refresh cookies
- Protected API endpoints
- User-specific order permissions
- Server-side price validation
- API request throttling
- Transaction-based checkout

## Project Status

Core features implemented.
Production configuration and deployment in progress.

## Disclaimer

This is an independent educational portfolio project.
It is not affiliated with Sony or PlayStation.

Payments are simulated. No real payment processing
is implemented.

## Developer

**Ali Jafarli**

Full-Stack Development Project

GitHub: https://github.com/alijafarlii

---

Developed by Ali Jafarli.