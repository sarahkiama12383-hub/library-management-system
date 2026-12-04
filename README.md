# library-management-system
Backend data layer for a library book catalog
# Library Management System

## Overview
A backend data layer built with NestJS, Prisma ORM, and PostgreSQL for managing library books, genres, and user roles.

## Schema Decisions

### Why Book References Genre (Normalization)
In our Prisma schema, the `Book` model references the `Genre` model through a foreign key (`genreId`) via `@relation` instead of embedding the genre name directly as a string inside the book record[span_15](start_span)[span_15](end_span). 

We chose this relational design for several key reasons:
1. **Data Integrity & Consistency:** If a genre name needs to be updated, it can be changed in a single place (`Genre` table) rather than updating hundreds of individual book rows.
2. **Storage Efficiency:** Storing a numeric foreign key ID uses less storage and indexes faster than repeating full string category names.
3. **Scalability:** It allows genres to hold relational metadata in the future without restructuring the book table.
# Library Management System

Full-stack library web application with a NestJS, Prisma ORM, and PostgreSQL backend (`api/`) and a React + Vite frontend (`client/`) for browsing books, managing reading lists, tracking borrow requests, booking study spaces, and leaving book reviews[span_2](start_span)[span_2](end_span)[span_3](start_span)[span_3](end_span)[span_4](start_span)[span_4](end_span)[span_5](start_span)[span_5](end_span).

## Features

- **Book Catalog & Search:** Browse all books, search by title or author, filter by genre, and view detailed book pages.
- **Book Reviews & Star Ratings:** View average ratings and reader comments on book detail pages, and submit 1–5 star ratings with optional reviews when logged in.
- **Reading List:** Add, remove, or clear books in a persistent reading list stored in `localStorage`.
- **Authentication & Role Protection:** Register and log in with JWT tokens, protecting member actions and restricting librarian routes.
- **Borrow Request Tracking & Fines:** Submit borrow requests from the reading list and update request status as a librarian, with automatic overdue fine calculation on late returns[span_6](start_span)[span_6](end_span).
- **Space Booking:** Reserve library study rooms with server-side time-overlap validation to prevent double bookings[span_7](start_span)[span_7](end_span)[span_8](start_span)[span_8](end_span).

## Tech Stack

- **Backend (`api/`):** NestJS, TypeScript, Prisma ORM, PostgreSQL, Jest[span_9](start_span)[span_9](end_span)[span_10](start_span)[span_10](end_span)
- **Frontend (`client/`):** React, Vite, React Router[span_11](start_span)[span_11](end_span)

## Schema Decisions

### Why Book References Genre (Normalization)

In our Prisma schema, the `Book` model references the `Genre` model through a foreign key (`genreId`) via `@relation` instead of embedding the genre name directly as a string inside the book record[span_12](start_span)[span_12](end_span):

1. **Data Integrity & Consistency:** If a genre name needs to be updated, it can be changed in a single place (`Genre` table) rather than updating hundreds of individual book rows[span_13](start_span)[span_13](end_span).
2. **Storage Efficiency:** Storing a foreign key ID uses less storage and indexes faster than repeating full string category names[span_14](start_span)[span_14](end_span).
3. **Scalability:** It allows genres to hold relational metadata in the future without restructuring the book table[span_15](start_span)[span_15](end_span).

## Local Setup

1. Clone the repository and install dependencies in both folders:
   ```bash
      cd api && npm install
         cd ../client && npm install
         