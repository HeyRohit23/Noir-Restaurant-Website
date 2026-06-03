# CLAUDE.md

## Project Overview

Build a modern, production-ready restaurant website using React.js. The website should be visually appealing, fully responsive, fast, and optimized for SEO and user experience.

## Tech Stack

### Frontend

* React.js
* Vite
* React Router DOM
* Tailwind CSS
* Axios
* React Hook Form
* Framer Motion

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

## Design Theme

* Premium restaurant experience
* Dark luxury theme
* Gold accent colors
* Modern typography
* Smooth animations
* Mobile-first responsive design

## Pages

### Home

* Hero section
* Featured dishes
* Restaurant highlights
* Testimonials
* Call-to-action

### About

* Restaurant story
* Chef information
* Mission and values

### Menu

* Food categories
* Search functionality
* Filtering
* Food cards

### Gallery

* Food images
* Restaurant images
* Lightbox preview

### Reservation

* Reservation form
* Date and time picker
* Guest count selection
* Success confirmation

### Contact

* Contact form
* Google Maps integration
* Business hours

### Admin Dashboard

* Login
* Manage menu items
* View reservations
* View contact messages

## Component Structure

src/
├── components/
│   ├── Navbar
│   ├── Hero
│   ├── FeaturedDishes
│   ├── MenuCard
│   ├── Footer
│   ├── ReservationForm
│   └── Testimonials
│
├── pages/
│   ├── Home
│   ├── About
│   ├── Menu
│   ├── Gallery
│   ├── Reservation
│   ├── Contact
│   └── Admin
│
├── services/
├── hooks/
├── context/
├── layouts/
├── routes/
└── assets/

## Features

### Customer Features

* Browse menu
* Search dishes
* Book table
* Contact restaurant
* View gallery

### Admin Features

* Login authentication
* CRUD menu items
* Manage reservations
* Manage messages

## API Endpoints

### Menu

GET /api/menu
POST /api/menu
PUT /api/menu/:id
DELETE /api/menu/:id

### Reservations

POST /api/reservations
GET /api/reservations

### Contact

POST /api/contact

### Authentication

POST /api/auth/login

## UI Requirements

* Responsive for mobile, tablet, desktop
* Accessible components
* Loading states
* Error handling
* Toast notifications
* Smooth page transitions

## Performance

* Code splitting
* Lazy loading
* Optimized images
* Lighthouse score 90+

## Coding Standards

* Functional components only
* React Hooks
* Clean architecture
* Reusable components
* Proper error boundaries
* Consistent folder structure

## Expected Output

Build a complete full-stack restaurant website using React.js, Node.js, Express.js, and MongoDB with a premium UI and production-ready code.
