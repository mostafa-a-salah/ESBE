# ESBE - Everest School of Business and Economics Website

## Overview
The ESBE website is a comprehensive platform built for the Everest School of Business and Economics. Its primary purpose is to attract middle managers, C-level executives, and board members across the MENA region by offering an elite educational experience comparable to global institutions like the London Business School. The project includes a public-facing website showcasing 55 programs with detailed information and an extensive, secure admin dashboard for managing content, leads, and site configurations. 

**Integration Status (October 30, 2025):** All dashboard features are now fully integrated with the public website. Content managed through the admin dashboard (homepage content, site settings, programmes, testimonials, blog posts, FAQs, About Us content with CEO message and accreditations, etc.) dynamically appears on the public website with proper fallbacks and security measures in place.

## User Preferences
I want iterative development.
Ask before making major changes.
I prefer detailed explanations.
Do not make changes to the folder `Z`.
Do not make changes to the file `Y`.

## System Architecture
The project utilizes a full-stack architecture comprising a React, TypeScript, Tailwind CSS, and Shadcn UI frontend, an Express.js and Node.js backend, and a PostgreSQL database managed with Drizzle ORM. State management is handled by TanStack React Query, form validation by React Hook Form with Zod, and routing by Wouter. Authentication is session-based using Express Session with a PostgreSQL store.

**UI/UX Decisions:** The design adheres to a premium business school aesthetic, inspired by institutions like LBS and Harvard, characterized by generous white space, clean typography (Inter, Playfair Display), and a professional color palette (Navy Blue, Powder Blue, Soft Green, Evergreen, Beige). It is mobile-first, responsive, and includes multilingual support (EN/AR) with RTL layout for Arabic. Dark mode is also implemented.

**Technical Implementations:**
- **Public Pages:** Features a dynamic homepage, comprehensive program listings (including executive education hubs, micro-credentials, corporate development), LBS-quality program detail pages with rich content, About Us, Contact, Admissions, FAQs, and Blog sections. Custom pages can be built using a flexible page builder.
- **Admin Features:** A protected dashboard provides full CRUD (Create, Read, Update, Delete) functionality for Leads (with CSV export), Programs, Faculty, Cohorts, Blog posts, Testimonials, FAQs, Homepage content, and Site Settings.
- **Security:** Session-based authentication with PostgreSQL persistence protects admin endpoints. Public endpoints strictly filter for published content, returning 404 for unpublished items.
- **Data Modeling:** PostgreSQL schemas (via Drizzle ORM) are designed for Programs, Faculty, Cohorts, Testimonials, FAQs, Homepage Content, Site Settings, Pages, Page Blocks, Media Assets, Users, Blog Posts, Brochure Requests, Contact Submissions, and Application Submissions. Key patterns include single-row upserts for global settings and a two-table design for the Page Builder using JSONB for dynamic content blocks.

**Feature Specifications:**
- **Lead Management:** Captures brochure requests, applications, and contact inquiries with CSV export.
- **Content Management:** Comprehensive CRUD for all public-facing content, including programs, faculty profiles, cohorts (dates, modes, seats), blog posts, testimonials, and FAQs.
- **Homepage & Site Settings Editors:** Enables non-technical users to manage hero sections, featured programs, testimonials, contact information, social links, and branding elements.
- **About Us Content Management:** 
  - **CEO Message:** Manage CEO name, title, message, and professional photo to prominently display leadership and human capital narrative
  - **Accreditations:** Add and manage accreditations and certifications with logos and provider links (AACSB, EQUIS, etc.) displayed in responsive grid
  - **Vision & Mission:** Edit vision and mission statements with dedicated sections
  - **Our Story:** Multi-paragraph narrative editor for institutional history
  - **Professional Imagery:** Stock images representing business excellence and human capital theme
- **Logo Management:** Site Settings dashboard now supports direct SVG file upload. Uploaded SVG logos are stored in the database and displayed inline on the Navigation header and Footer. Falls back to Logo URL or default branding if no SVG is uploaded.
- **Industry Focus Section:** Homepage displays key industry sectors served by ESBE (Financial Services, Healthcare, Technology, Manufacturing) with professional imagery, descriptions, and responsive card grid layout. Managed via Homepage Editor "Industry Focus" tab using JSONB storage for flexible sector data (name, description, imageUrl).
- **Page Builder:** Allows creation and editing of custom static pages using a block-based system (Text, Hero, CTA, Image) with publish/unpublish toggles.
- **Multilingual Support:** Supports English and Arabic with a language toggle and RTL layout.
- **Interactive Elements:** Brochure download modal and multi-step application forms.

## External Dependencies
- **Database:** PostgreSQL (Neon)
- **ORM:** Drizzle ORM
- **Authentication:** Express Session with `connect-pg-simple` (PostgreSQL store)
- **Frontend UI Frameworks:** Tailwind CSS, Shadcn UI
- **State Management:** TanStack React Query
- **Form Management:** React Hook Form
- **Validation:** Zod
- **Routing:** Wouter