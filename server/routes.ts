import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertProgramSchema, 
  insertBrochureRequestSchema,
  insertContactSubmissionSchema,
  insertApplicationSubmissionSchema,
  insertFacultySchema,
  insertTeamProfileSchema,
  insertCohortSchema,
  insertBlogPostSchema,
  insertTestimonialSchema,
  insertFaqSchema,
  insertHomepageContentSchema,
  insertSiteSettingsSchema,
  insertAboutContentSchema,
} from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import bcrypt from "bcryptjs";
import { z } from "zod";
import DOMPurify from "isomorphic-dompurify";

// Authentication middleware - exported for use in other routes
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication endpoints
  app.post("/api/auth/login", async (req, res) => {
    try {
      const schema = z.object({
        username: z.string(),
        password: z.string(),
      });
      
      const result = schema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const user = await storage.getUserByUsername(result.data.username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(result.data.password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      if (!user.active) {
        return res.status(401).json({ error: "Account is inactive" });
      }

      req.session.userId = user.id;
      res.json({ 
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      });
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/session", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        req.session.destroy(() => {});
        return res.status(401).json({ error: "User not found" });
      }

      res.json({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch session" });
    }
  });

  // Programs endpoints
  app.get("/api/programs", async (_req, res) => {
    try {
      const programs = await storage.getPrograms();
      res.json(programs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch programs" });
    }
  });

  app.get("/api/programs/:id", async (req, res) => {
    try {
      const program = await storage.getProgram(req.params.id);
      if (!program) {
        return res.status(404).json({ error: "Program not found" });
      }
      res.json(program);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch program" });
    }
  });

  app.post("/api/programs", async (req, res) => {
    try {
      const result = insertProgramSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }
      
      const program = await storage.createProgram(result.data);
      res.status(201).json(program);
    } catch (error) {
      res.status(500).json({ error: "Failed to create program" });
    }
  });

  app.put("/api/programs/:id", async (req, res) => {
    try {
      const result = insertProgramSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const program = await storage.updateProgram(req.params.id, result.data);
      if (!program) {
        return res.status(404).json({ error: "Program not found" });
      }
      res.json(program);
    } catch (error) {
      res.status(500).json({ error: "Failed to update program" });
    }
  });

  app.delete("/api/programs/:id", async (req, res) => {
    try {
      const success = await storage.deleteProgram(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Program not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete program" });
    }
  });

  // Blog Posts endpoints
  app.get("/api/blog-posts", async (_req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog-posts/:id", async (req, res) => {
    try {
      const post = await storage.getBlogPost(req.params.id);
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  // Brochure Request endpoint (public)
  app.post("/api/brochure-requests", async (req, res) => {
    try {
      const result = insertBrochureRequestSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const request = await storage.createBrochureRequest(result.data);
      res.status(201).json(request);
    } catch (error) {
      res.status(500).json({ error: "Failed to submit brochure request" });
    }
  });

  // Admin-only lead endpoints
  app.get("/api/admin/leads/brochure", requireAuth, async (_req, res) => {
    try {
      const requests = await storage.getBrochureRequests();
      res.json(requests);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch brochure requests" });
    }
  });

  app.get("/api/admin/leads/applications", requireAuth, async (_req, res) => {
    try {
      const applications = await storage.getApplicationSubmissions();
      res.json(applications);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch applications" });
    }
  });

  app.get("/api/admin/leads/contacts", requireAuth, async (_req, res) => {
    try {
      const contacts = await storage.getContactSubmissions();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  // Admin-only programme endpoints
  app.get("/api/admin/programs", requireAuth, async (_req, res) => {
    try {
      const programs = await storage.getPrograms();
      res.json(programs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch programmes" });
    }
  });

  app.post("/api/admin/programs", requireAuth, async (req, res) => {
    try {
      const result = insertProgramSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const program = await storage.createProgram(result.data);
      res.status(201).json(program);
    } catch (error) {
      res.status(500).json({ error: "Failed to create programme" });
    }
  });

  app.patch("/api/admin/programs/:id", requireAuth, async (req, res) => {
    try {
      const result = insertProgramSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const program = await storage.updateProgram(req.params.id, result.data);
      if (!program) {
        return res.status(404).json({ error: "Programme not found" });
      }
      res.json(program);
    } catch (error) {
      res.status(500).json({ error: "Failed to update programme" });
    }
  });

  app.delete("/api/admin/programs/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteProgram(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Programme not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete programme" });
    }
  });

  // Admin-only faculty endpoints
  app.get("/api/admin/faculty", requireAuth, async (_req, res) => {
    try {
      const facultyMembers = await storage.getFaculty();
      res.json(facultyMembers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch faculty" });
    }
  });

  app.post("/api/admin/faculty", requireAuth, async (req, res) => {
    try {
      const result = insertFacultySchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const member = await storage.createFaculty(result.data);
      res.status(201).json(member);
    } catch (error) {
      res.status(500).json({ error: "Failed to create faculty member" });
    }
  });

  app.patch("/api/admin/faculty/:id", requireAuth, async (req, res) => {
    try {
      const result = insertFacultySchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const member = await storage.updateFaculty(req.params.id, result.data);
      if (!member) {
        return res.status(404).json({ error: "Faculty member not found" });
      }
      res.json(member);
    } catch (error) {
      res.status(500).json({ error: "Failed to update faculty member" });
    }
  });

  app.delete("/api/admin/faculty/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteFaculty(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Faculty member not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete faculty member" });
    }
  });

  // Public team profiles endpoint (active profiles only)
  app.get("/api/team-profiles", async (_req, res) => {
    try {
      const profiles = await storage.getActiveTeamProfiles();
      res.json(profiles);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch team profiles" });
    }
  });

  // Admin-only team profile endpoints
  app.get("/api/admin/team-profiles", requireAuth, async (_req, res) => {
    try {
      const profiles = await storage.getTeamProfiles();
      res.json(profiles);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch team profiles" });
    }
  });

  app.get("/api/admin/team-profiles/:id", requireAuth, async (req, res) => {
    try {
      const profile = await storage.getTeamProfile(req.params.id);
      if (!profile) {
        return res.status(404).json({ error: "Team profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch team profile" });
    }
  });

  app.post("/api/admin/team-profiles", requireAuth, async (req, res) => {
    try {
      const result = insertTeamProfileSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const profile = await storage.createTeamProfile(result.data);
      res.status(201).json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to create team profile" });
    }
  });

  app.patch("/api/admin/team-profiles/:id", requireAuth, async (req, res) => {
    try {
      const result = insertTeamProfileSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const profile = await storage.updateTeamProfile(req.params.id, result.data);
      if (!profile) {
        return res.status(404).json({ error: "Team profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to update team profile" });
    }
  });

  app.delete("/api/admin/team-profiles/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteTeamProfile(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Team profile not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete team profile" });
    }
  });

  // Admin-only cohort endpoints
  app.get("/api/admin/cohorts", requireAuth, async (_req, res) => {
    try {
      const cohorts = await storage.getCohorts();
      res.json(cohorts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cohorts" });
    }
  });

  app.post("/api/admin/cohorts", requireAuth, async (req, res) => {
    try {
      const result = insertCohortSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const cohort = await storage.createCohort(result.data);
      res.status(201).json(cohort);
    } catch (error) {
      res.status(500).json({ error: "Failed to create cohort" });
    }
  });

  app.patch("/api/admin/cohorts/:id", requireAuth, async (req, res) => {
    try {
      const result = insertCohortSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const cohort = await storage.updateCohort(req.params.id, result.data);
      if (!cohort) {
        return res.status(404).json({ error: "Cohort not found" });
      }
      res.json(cohort);
    } catch (error) {
      res.status(500).json({ error: "Failed to update cohort" });
    }
  });

  app.delete("/api/admin/cohorts/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteCohort(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Cohort not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete cohort" });
    }
  });

  // Admin-only blog post endpoints
  app.get("/api/admin/blog", requireAuth, async (_req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  app.post("/api/admin/blog", requireAuth, async (req, res) => {
    try {
      const result = insertBlogPostSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const post = await storage.createBlogPost(result.data);
      res.status(201).json(post);
    } catch (error) {
      res.status(500).json({ error: "Failed to create blog post" });
    }
  });

  app.patch("/api/admin/blog/:id", requireAuth, async (req, res) => {
    try {
      const result = insertBlogPostSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const post = await storage.updateBlogPost(req.params.id, result.data);
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: "Failed to update blog post" });
    }
  });

  app.delete("/api/admin/blog/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteBlogPost(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete blog post" });
    }
  });

  // Public testimonials endpoint (only active testimonials)
  app.get("/api/testimonials", async (_req, res) => {
    try {
      const allTestimonials = await storage.getTestimonials();
      const activeTestimonials = allTestimonials.filter(t => t.active);
      res.json(activeTestimonials);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch testimonials" });
    }
  });

  // Admin-only testimonials endpoints
  app.get("/api/admin/testimonials", requireAuth, async (_req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch testimonials" });
    }
  });

  app.post("/api/admin/testimonials", requireAuth, async (req, res) => {
    try {
      const result = insertTestimonialSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const testimonial = await storage.createTestimonial(result.data);
      res.status(201).json(testimonial);
    } catch (error) {
      res.status(500).json({ error: "Failed to create testimonial" });
    }
  });

  app.patch("/api/admin/testimonials/:id", requireAuth, async (req, res) => {
    try {
      const result = insertTestimonialSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const testimonial = await storage.updateTestimonial(req.params.id, result.data);
      if (!testimonial) {
        return res.status(404).json({ error: "Testimonial not found" });
      }
      res.json(testimonial);
    } catch (error) {
      res.status(500).json({ error: "Failed to update testimonial" });
    }
  });

  app.delete("/api/admin/testimonials/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteTestimonial(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Testimonial not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete testimonial" });
    }
  });

  // FAQ endpoints (public GET, admin-only POST/PATCH/DELETE)
  app.get("/api/faqs", async (_req, res) => {
    try {
      const allFaqs = await storage.getFaqs();
      // Only return active FAQs for public endpoint
      const activeFaqs = allFaqs.filter(faq => faq.active);
      res.json(activeFaqs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch FAQs" });
    }
  });

  app.get("/api/admin/faqs", requireAuth, async (_req, res) => {
    try {
      const allFaqs = await storage.getFaqs();
      res.json(allFaqs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch FAQs" });
    }
  });

  app.post("/api/admin/faqs", requireAuth, async (req, res) => {
    try {
      const result = insertFaqSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const faq = await storage.createFaq(result.data);
      res.status(201).json(faq);
    } catch (error) {
      res.status(500).json({ error: "Failed to create FAQ" });
    }
  });

  app.patch("/api/admin/faqs/:id", requireAuth, async (req, res) => {
    try {
      const result = insertFaqSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const faq = await storage.updateFaq(req.params.id, result.data);
      if (!faq) {
        return res.status(404).json({ error: "FAQ not found" });
      }
      res.json(faq);
    } catch (error) {
      res.status(500).json({ error: "Failed to update FAQ" });
    }
  });

  app.delete("/api/admin/faqs/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deleteFaq(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "FAQ not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete FAQ" });
    }
  });

  // Contact Submission endpoint
  app.post("/api/contact-submissions", async (req, res) => {
    try {
      const result = insertContactSubmissionSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const submission = await storage.createContactSubmission(result.data);
      res.status(201).json(submission);
    } catch (error) {
      res.status(500).json({ error: "Failed to submit contact form" });
    }
  });

  // Application Submission endpoint
  app.post("/api/application-submissions", async (req, res) => {
    try {
      const result = insertApplicationSubmissionSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const submission = await storage.createApplicationSubmission(result.data);
      res.status(201).json(submission);
    } catch (error) {
      res.status(500).json({ error: "Failed to submit application" });
    }
  });

  // Homepage Content endpoints (public GET, admin-only PATCH)
  app.get("/api/homepage-content", async (_req, res) => {
    try {
      const content = await storage.getHomepageContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch homepage content" });
    }
  });

  app.get("/api/featured-programmes", async (_req, res) => {
    try {
      const content = await storage.getHomepageContent();
      if (!content) {
        return res.json([]);
      }
      const featuredIds = [
        content.featuredProgramme1Id,
        content.featuredProgramme2Id,
        content.featuredProgramme3Id,
      ].filter(Boolean);
      
      if (featuredIds.length === 0) {
        return res.json([]);
      }

      const programmes = await storage.getProgramsByIds(featuredIds as string[]);
      // Return only visible programmes
      res.json(programmes.filter(p => p.visible));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured programmes" });
    }
  });

  app.patch("/api/admin/homepage-content", requireAuth, async (req, res) => {
    try {
      const result = insertHomepageContentSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const content = await storage.updateHomepageContent(result.data);
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to update homepage content" });
    }
  });

  // Site Settings endpoints (public GET, admin-only PATCH)
  app.get("/api/site-settings", async (_req, res) => {
    try {
      const settings = await storage.getSiteSettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch site settings" });
    }
  });

  app.patch("/api/admin/site-settings", requireAuth, async (req, res) => {
    try {
      const result = insertSiteSettingsSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      // Sanitize SVG content if present to prevent XSS attacks
      const sanitizedData = { ...result.data };
      if (sanitizedData.logoSvg) {
        sanitizedData.logoSvg = DOMPurify.sanitize(sanitizedData.logoSvg, {
          USE_PROFILES: { svg: true, svgFilters: true },
          ADD_TAGS: ['svg', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'g', 'defs', 'use'],
          ADD_ATTR: ['viewBox', 'xmlns', 'fill', 'stroke', 'stroke-width', 'd', 'transform', 'cx', 'cy', 'r', 'x', 'y', 'width', 'height'],
        });
      }

      const settings = await storage.updateSiteSettings(sanitizedData);
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Failed to update site settings" });
    }
  });

  // About Us Content - Public endpoint
  app.get("/api/about-content", async (_req, res) => {
    try {
      const content = await storage.getAboutContent();
      res.json(content || {});
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch about us content" });
    }
  });

  // About Us Content - Admin endpoint
  app.get("/api/admin/about-content", requireAuth, async (_req, res) => {
    try {
      const content = await storage.getAboutContent();
      res.json(content || {});
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch about us content" });
    }
  });

  app.patch("/api/admin/about-content", requireAuth, async (req, res) => {
    try {
      const result = insertAboutContentSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const content = await storage.updateAboutContent(result.data);
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to update about us content" });
    }
  });

  // Page Builder - Pages (admin-only list endpoint)
  app.get("/api/admin/pages", requireAuth, async (_req, res) => {
    try {
      const allPages = await storage.getPages();
      res.json(allPages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pages" });
    }
  });

  // Public endpoint - only published pages
  app.get("/api/pages", async (_req, res) => {
    try {
      const allPages = await storage.getPages();
      const publishedPages = allPages.filter(page => page.published);
      res.json(publishedPages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pages" });
    }
  });

  app.get("/api/pages/:id", async (req, res) => {
    try {
      const page = await storage.getPage(req.params.id);
      if (!page || !page.published) {
        return res.status(404).json({ error: "Page not found" });
      }
      res.json(page);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch page" });
    }
  });

  app.get("/api/pages/slug/:slug", async (req, res) => {
    try {
      const page = await storage.getPageBySlug(req.params.slug);
      if (!page || !page.published) {
        return res.status(404).json({ error: "Page not found" });
      }
      res.json(page);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch page" });
    }
  });

  app.post("/api/admin/pages", requireAuth, async (req, res) => {
    try {
      const { insertPageSchema } = await import("@shared/schema");
      const result = insertPageSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const page = await storage.createPage(result.data);
      res.status(201).json(page);
    } catch (error) {
      res.status(500).json({ error: "Failed to create page" });
    }
  });

  app.patch("/api/admin/pages/:id", requireAuth, async (req, res) => {
    try {
      const { insertPageSchema } = await import("@shared/schema");
      const result = insertPageSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const page = await storage.updatePage(req.params.id, result.data);
      if (!page) {
        return res.status(404).json({ error: "Page not found" });
      }
      res.json(page);
    } catch (error) {
      res.status(500).json({ error: "Failed to update page" });
    }
  });

  app.delete("/api/admin/pages/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deletePage(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Page not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete page" });
    }
  });

  // Page Builder - Page Blocks (admin-only CRUD)
  app.get("/api/admin/pages/:pageId/blocks", requireAuth, async (req, res) => {
    try {
      const blocks = await storage.getPageBlocks(req.params.pageId);
      res.json(blocks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch page blocks" });
    }
  });

  app.post("/api/admin/pages/:pageId/blocks", requireAuth, async (req, res) => {
    try {
      const { insertPageBlockSchema } = await import("@shared/schema");
      const result = insertPageBlockSchema.safeParse({
        ...req.body,
        pageId: req.params.pageId,
      });
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const block = await storage.createPageBlock(result.data);
      res.status(201).json(block);
    } catch (error) {
      res.status(500).json({ error: "Failed to create page block" });
    }
  });

  app.patch("/api/admin/page-blocks/:id", requireAuth, async (req, res) => {
    try {
      const { insertPageBlockSchema } = await import("@shared/schema");
      const result = insertPageBlockSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromZodError(result.error).message });
      }

      const block = await storage.updatePageBlock(req.params.id, result.data);
      if (!block) {
        return res.status(404).json({ error: "Page block not found" });
      }
      res.json(block);
    } catch (error) {
      res.status(500).json({ error: "Failed to update page block" });
    }
  });

  app.delete("/api/admin/page-blocks/:id", requireAuth, async (req, res) => {
    try {
      const success = await storage.deletePageBlock(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Page block not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete page block" });
    }
  });

  app.post("/api/admin/pages/:pageId/blocks/reorder", requireAuth, async (req, res) => {
    try {
      const { blockIds } = req.body;
      if (!Array.isArray(blockIds)) {
        return res.status(400).json({ error: "blockIds must be an array" });
      }

      const success = await storage.reorderPageBlocks(req.params.pageId, blockIds);
      res.json({ success });
    } catch (error) {
      res.status(500).json({ error: "Failed to reorder page blocks" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
