import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Programs table - for the business school programmes
export const programs = pgTable("programs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  track: text("track").notNull(), // "executive", "microcredentials", "corporate"
  line: text("line"), // For executive track: "A", "B", "C", "D"
  brochureUrl: text("brochure_url"), // URL to uploaded PDF
  duration: text("duration"),
  price: text("price"),
  // New ESBE fields
  visible: boolean("visible").default(true),
  heroImage: text("hero_image"), // URL to hero image
  thumbnailImage: text("thumbnail_image"), // URL to thumbnail
  shortSummary: text("short_summary"), // 2-3 sentences for cards
  overview: text("overview"), // Rich text executive summary
  format: text("format"), // "Online", "Hybrid", "On-campus"
  locations: jsonb("locations").$type<string[]>(), // Array of locations
  language: text("language"), // e.g., "English (Arabic subtitles)"
  credential: text("credential"), // e.g., "UK CPD Certified"
  tuition: text("tuition"), // Tuition (supports currency symbols, "Custom Pricing", etc.)
  whoShouldAttend: jsonb("who_should_attend").$type<string[]>(),
  outcomes: jsonb("outcomes").$type<string[]>(), // Learning outcomes
  modules: jsonb("modules").$type<Array<{title: string; description: string; duration?: string}>>(),
  admissionsRequirements: jsonb("admissions_requirements").$type<string[]>(),
  faqs: jsonb("faqs").$type<Array<{question: string; answer: string}>>(),
  tags: jsonb("tags").$type<string[]>(), // e.g., ["Leadership", "ESG", "Fintech"]
  feesNotes: text("fees_notes"), // Payment plans, scholarships
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProgramSchema = createInsertSchema(programs).omit({
  id: true,
  createdAt: true,
});

export type InsertProgram = z.infer<typeof insertProgramSchema>;
export type Program = typeof programs.$inferSelect;

// Blog posts
export const blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  author: text("author").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url"),
  publishedAt: timestamp("published_at").defaultNow(),
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  publishedAt: true,
});

export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;

// Brochure download requests
export const brochureRequests = pgTable("brochure_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  programId: varchar("program_id").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  jobTitle: text("job_title").notNull(),
  company: text("company").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertBrochureRequestSchema = createInsertSchema(brochureRequests).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
});

export type InsertBrochureRequest = z.infer<typeof insertBrochureRequestSchema>;
export type BrochureRequest = typeof brochureRequests.$inferSelect;

// Contact form submissions
export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

// Application submissions
export const applicationSubmissions = pgTable("application_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  programId: varchar("program_id").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  jobTitle: text("job_title").notNull(),
  company: text("company").notNull(),
  yearsExperience: text("years_experience").notNull(),
  education: text("education").notNull(),
  motivation: text("motivation").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertApplicationSubmissionSchema = createInsertSchema(applicationSubmissions).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  motivation: z.string().min(50, "Please provide at least 50 characters explaining your motivation"),
});

export type InsertApplicationSubmission = z.infer<typeof insertApplicationSubmissionSchema>;
export type ApplicationSubmission = typeof applicationSubmissions.$inferSelect;

// Faculty table
export const faculty = pgTable("faculty", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  title: text("title").notNull(), // e.g., "Professor of Economics"
  bio: text("bio").notNull(), // Full biography
  shortBio: text("short_bio"), // 2-3 sentences for programme pages
  photoUrl: text("photo_url"), // URL to headshot
  expertise: jsonb("expertise").$type<string[]>(), // e.g., ["Leadership", "ESG"]
  linkedInUrl: text("linkedin_url"),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFacultySchema = createInsertSchema(faculty).omit({
  id: true,
  createdAt: true,
});

export type InsertFaculty = z.infer<typeof insertFacultySchema>;
export type Faculty = typeof faculty.$inferSelect;

// Cohorts table - for programme dates and schedules
export const cohorts = pgTable("cohorts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  programId: varchar("program_id").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  mode: text("mode").notNull(), // "Online", "Hybrid", "On-campus"
  city: text("city"), // "Dubai", "Cairo", "Remote"
  applicationDeadline: timestamp("application_deadline"),
  seatsAvailable: integer("seats_available"),
  status: text("status").default("upcoming"), // "upcoming", "in_progress", "completed"
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCohortSchema = createInsertSchema(cohorts).omit({
  id: true,
  createdAt: true,
});

export type InsertCohort = z.infer<typeof insertCohortSchema>;
export type Cohort = typeof cohorts.$inferSelect;

// Testimonials table
export const testimonials = pgTable("testimonials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  title: text("title").notNull(), // Job title, e.g., "CFO"
  company: text("company").notNull(),
  quote: text("quote").notNull(), // 2-4 sentence testimonial
  photoUrl: text("photo_url"), // Optional headshot
  programId: varchar("program_id"), // Link to programme they completed
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
});

export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonials.$inferSelect;

// Media Assets table - for image/document management
export const mediaAssets = pgTable("media_assets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  url: text("url").notNull(), // Full URL to the asset
  altText: text("alt_text"), // For images
  caption: text("caption"),
  fileType: text("file_type").notNull(), // "image", "pdf", "document"
  mimeType: text("mime_type"), // e.g., "image/jpeg", "application/pdf"
  fileSize: integer("file_size"), // Size in bytes
  uploadedAt: timestamp("uploaded_at").defaultNow(),
});

export const insertMediaAssetSchema = createInsertSchema(mediaAssets).omit({
  id: true,
  uploadedAt: true,
});

export type InsertMediaAsset = z.infer<typeof insertMediaAssetSchema>;
export type MediaAsset = typeof mediaAssets.$inferSelect;

// FAQs table - for frequently asked questions
export const faqs = pgTable("faqs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: text("category").notNull(), // "Admissions", "Programme Structure", "Financial", etc.
  order: integer("order").default(0), // For custom ordering within category
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFaqSchema = createInsertSchema(faqs).omit({
  id: true,
  createdAt: true,
});

export type InsertFaq = z.infer<typeof insertFaqSchema>;
export type Faq = typeof faqs.$inferSelect;

// Users table - for admin authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(), // Hashed password
  email: text("email").notNull().unique(),
  role: text("role").notNull().default("admin"), // "admin", "marketing", "admissions"
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Homepage Content table - for editable homepage sections
export const homepageContent = pgTable("homepage_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  // Hero Section
  heroBadgeText: text("hero_badge_text").notNull().default("Elevate Your Leadership"),
  heroTitle: text("hero_title").notNull().default("Transform Leaders,"),
  heroSubtitle: text("hero_subtitle").notNull().default("Transform Organizations"),
  heroDescription: text("hero_description").notNull().default("Join the ranks of elite executives who have redefined success through our world-renowned programmes."),
  heroPrimaryCtaText: text("hero_primary_cta_text").notNull().default("Explore Programmes"),
  heroPrimaryCtaLink: text("hero_primary_cta_link").notNull().default("/programmes"),
  heroSecondaryCtaText: text("hero_secondary_cta_text").notNull().default("Apply Now"),
  heroSecondaryCtaLink: text("hero_secondary_cta_link").notNull().default("/apply"),
  // Stats Section
  stat1Value: text("stat1_value").notNull().default("10,000+"),
  stat1Label: text("stat1_label").notNull().default("Alumni Worldwide"),
  stat2Value: text("stat2_value").notNull().default("50+"),
  stat2Label: text("stat2_label").notNull().default("Countries Represented"),
  stat3Value: text("stat3_value").notNull().default("95%"),
  stat3Label: text("stat3_label").notNull().default("Career Advancement"),
  stat4Value: text("stat4_value").notNull().default("25+"),
  stat4Label: text("stat4_label").notNull().default("Years of Excellence"),
  // Programme Tracks Section
  tracksTitle: text("tracks_title").notNull().default("Our Programme Tracks"),
  tracksSubtitle: text("tracks_subtitle").notNull().default("Choose the path that aligns with your leadership journey"),
  // Testimonials Section
  testimonialsTitle: text("testimonials_title").notNull().default("What Our Alumni Say"),
  testimonialsSubtitle: text("testimonials_subtitle").notNull().default("Hear from leaders who have transformed their careers"),
  // Final CTA Section
  ctaTitle: text("cta_title").notNull().default("Ready to Transform Your Future?"),
  ctaDescription: text("cta_description").notNull().default("Join the next generation of transformative leaders"),
  ctaPrimaryText: text("cta_primary_text").notNull().default("Apply Now"),
  ctaPrimaryLink: text("cta_primary_link").notNull().default("/apply"),
  ctaSecondaryText: text("cta_secondary_text").notNull().default("Download Brochure"),
  ctaSecondaryLink: text("cta_secondary_link").notNull().default("/programmes"),
  // Industry Focus Section
  industryFocusTitle: text("industry_focus_title").notNull().default("Industries We Serve"),
  industryFocusSubtitle: text("industry_focus_subtitle").notNull().default("Delivering specialized expertise across key sectors"),
  industrySectors: jsonb("industry_sectors").$type<Array<{
    name: string;
    description: string;
    imageUrl: string;
  }>>(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertHomepageContentSchema = createInsertSchema(homepageContent).omit({
  id: true,
  updatedAt: true,
});

export type InsertHomepageContent = z.infer<typeof insertHomepageContentSchema>;
export type HomepageContent = typeof homepageContent.$inferSelect;

// Site Settings table - for global site configuration
export const siteSettings = pgTable("site_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  // Contact Information
  contactEmail: text("contact_email").notNull().default("info@esbe.edu"),
  contactPhone: text("contact_phone").notNull().default("+971 4 XXX XXXX"),
  contactAddress: text("contact_address").notNull().default("Dubai, United Arab Emirates"),
  // Social Media Links
  linkedinUrl: text("linkedin_url"),
  twitterUrl: text("twitter_url"),
  facebookUrl: text("facebook_url"),
  instagramUrl: text("instagram_url"),
  youtubeUrl: text("youtube_url"),
  // Footer Content
  footerTagline: text("footer_tagline").notNull().default("Empowering leaders to transform organizations and shape the future of business through world-class education."),
  copyrightText: text("copyright_text").notNull().default("© 2025 Business School. All rights reserved."),
  // Branding
  siteName: text("site_name").notNull().default("ESBE"),
  siteTagline: text("site_tagline").notNull().default("Everest School of Business and Economics"),
  logoUrl: text("logo_url"),
  logoSvg: text("logo_svg"), // SVG content stored as text
  faviconUrl: text("favicon_url"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertSiteSettingsSchema = createInsertSchema(siteSettings).omit({
  id: true,
  updatedAt: true,
});

export type InsertSiteSettings = z.infer<typeof insertSiteSettingsSchema>;
export type SiteSettings = typeof siteSettings.$inferSelect;

// About Us Content table - for About Us page content
export const aboutContent = pgTable("about_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  // Hero Section
  heroTitle: text("hero_title").notNull().default("About Us"),
  heroSubtitle: text("hero_subtitle").notNull().default("Leading the transformation of business education for over 25 years"),
  heroImageUrl: text("hero_image_url"),
  // CEO Message Section
  ceoName: text("ceo_name").notNull().default("Dr. Sarah Johnson"),
  ceoTitle: text("ceo_title").notNull().default("Dean & Chief Executive Officer"),
  ceoPhotoUrl: text("ceo_photo_url"),
  ceoMessage: text("ceo_message").notNull().default("Welcome to our institution. We believe in the power of human capital to drive sustainable economic growth and transformation."),
  // Vision & Mission
  visionTitle: text("vision_title").notNull().default("Our Vision"),
  visionText: text("vision_text").notNull().default("To be the global leader in executive education, recognized for transforming leaders who shape the future of business and society."),
  missionTitle: text("mission_title").notNull().default("Our Mission"),
  missionText: text("mission_text").notNull().default("To empower executives and organizations with cutting-edge knowledge, practical skills, and transformative insights."),
  // Story Section
  storyTitle: text("story_title").notNull().default("Our Story"),
  storyParagraph1: text("story_paragraph_1").notNull().default("Founded in 1999, our institution emerged from a vision to bridge the gap between academic theory and business practice."),
  storyParagraph2: text("story_paragraph_2"),
  storyParagraph3: text("story_paragraph_3"),
  storyParagraph4: text("story_paragraph_4"),
  // Additional Images
  teamImageUrl: text("team_image_url"), // Team collaboration image
  campusImageUrl: text("campus_image_url"), // Campus/facility image
  // Accreditations
  accreditations: jsonb("accreditations").$type<Array<{
    name: string;
    description: string;
    logoUrl: string;
    providerUrl: string;
  }>>(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertAboutContentSchema = createInsertSchema(aboutContent).omit({
  id: true,
  updatedAt: true,
});

export type InsertAboutContent = z.infer<typeof insertAboutContentSchema>;
export type AboutContent = typeof aboutContent.$inferSelect;

// Team Profiles table - for leadership/team member profiles on About page
export const teamProfiles = pgTable("team_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  title: text("title").notNull(),
  bio: text("bio").notNull(),
  photoUrl: text("photo_url"),
  displayOrder: integer("display_order").notNull().default(0),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertTeamProfileSchema = createInsertSchema(teamProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertTeamProfile = z.infer<typeof insertTeamProfileSchema>;
export type TeamProfile = typeof teamProfiles.$inferSelect;

// Page Builder - Custom Pages
export const pages = pgTable("pages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: text("slug").notNull().unique(), // URL path like "/custom-page"
  title: text("title").notNull(),
  excerpt: text("excerpt"), // Short summary/subtitle
  content: text("content"), // Main body content
  featuredImage: text("featured_image"), // Hero/banner image URL
  metaDescription: text("meta_description"),
  published: boolean("published").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertPageSchema = createInsertSchema(pages).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertPage = z.infer<typeof insertPageSchema>;
export type Page = typeof pages.$inferSelect;

// Page Builder - Content Blocks
export const pageBlocks = pgTable("page_blocks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pageId: varchar("page_id").notNull(),
  type: text("type").notNull(), // "hero", "text", "image", "cta", "stats", "features"
  order: integer("order").notNull().default(0),
  // Block data stored as JSON
  data: jsonb("data").$type<{
    // Hero block
    badgeText?: string;
    title?: string;
    subtitle?: string;
    description?: string;
    imageUrl?: string;
    primaryCtaText?: string;
    primaryCtaLink?: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
    // Text block
    heading?: string;
    body?: string;
    alignment?: "left" | "center" | "right";
    // Image block
    url?: string;
    caption?: string;
    alt?: string;
    // Stats block
    stats?: Array<{ value: string; label: string }>;
    // Features block
    features?: Array<{ icon?: string; title: string; description: string }>;
  }>().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPageBlockSchema = createInsertSchema(pageBlocks).omit({
  id: true,
  createdAt: true,
});

export type InsertPageBlock = z.infer<typeof insertPageBlockSchema>;
export type PageBlock = typeof pageBlocks.$inferSelect;
