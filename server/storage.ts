import {
  programs, type Program, type InsertProgram,
  blogPosts, type BlogPost, type InsertBlogPost,
  brochureRequests, type BrochureRequest, type InsertBrochureRequest,
  contactSubmissions, type ContactSubmission, type InsertContactSubmission,
  applicationSubmissions, type ApplicationSubmission, type InsertApplicationSubmission,
  faculty, type Faculty, type InsertFaculty,
  cohorts, type Cohort, type InsertCohort,
  testimonials, type Testimonial, type InsertTestimonial,
  mediaAssets, type MediaAsset, type InsertMediaAsset,
  users, type User, type InsertUser,
  faqs, type Faq, type InsertFaq,
  homepageContent, type HomepageContent, type InsertHomepageContent,
  siteSettings, type SiteSettings, type InsertSiteSettings,
  aboutContent, type AboutContent, type InsertAboutContent,
  teamProfiles, type TeamProfile, type InsertTeamProfile,
  pages, type Page, type InsertPage,
  pageBlocks, type PageBlock, type InsertPageBlock,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Programs
  getPrograms(): Promise<Program[]>;
  getProgram(id: string): Promise<Program | undefined>;
  getProgramsByIds(ids: string[]): Promise<Program[]>;
  createProgram(program: InsertProgram): Promise<Program>;
  updateProgram(id: string, program: InsertProgram): Promise<Program | undefined>;
  deleteProgram(id: string): Promise<boolean>;

  // Blog Posts
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, post: InsertBlogPost): Promise<BlogPost | undefined>;
  deleteBlogPost(id: string): Promise<boolean>;

  // Brochure Requests
  getBrochureRequests(): Promise<BrochureRequest[]>;
  createBrochureRequest(request: InsertBrochureRequest): Promise<BrochureRequest>;

  // Contact Submissions
  getContactSubmissions(): Promise<ContactSubmission[]>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;

  // Application Submissions
  getApplicationSubmissions(): Promise<ApplicationSubmission[]>;
  createApplicationSubmission(submission: InsertApplicationSubmission): Promise<ApplicationSubmission>;

  // Faculty
  getFaculty(): Promise<Faculty[]>;
  getFacultyMember(id: string): Promise<Faculty | undefined>;
  createFaculty(member: InsertFaculty): Promise<Faculty>;
  updateFaculty(id: string, member: InsertFaculty): Promise<Faculty | undefined>;
  deleteFaculty(id: string): Promise<boolean>;

  // Cohorts
  getCohorts(): Promise<Cohort[]>;
  getCohort(id: string): Promise<Cohort | undefined>;
  createCohort(cohort: InsertCohort): Promise<Cohort>;
  updateCohort(id: string, cohort: InsertCohort): Promise<Cohort | undefined>;
  deleteCohort(id: string): Promise<boolean>;

  // Testimonials
  getTestimonials(): Promise<Testimonial[]>;
  getTestimonial(id: string): Promise<Testimonial | undefined>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(id: string, testimonial: InsertTestimonial): Promise<Testimonial | undefined>;
  deleteTestimonial(id: string): Promise<boolean>;

  // Media Assets
  getMediaAssets(): Promise<MediaAsset[]>;
  getMediaAsset(id: string): Promise<MediaAsset | undefined>;
  createMediaAsset(asset: InsertMediaAsset): Promise<MediaAsset>;
  updateMediaAsset(id: string, asset: Partial<InsertMediaAsset>): Promise<MediaAsset | undefined>;
  deleteMediaAsset(id: string): Promise<boolean>;

  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // FAQs
  getFaqs(): Promise<Faq[]>;
  getFaq(id: string): Promise<Faq | undefined>;
  createFaq(faq: InsertFaq): Promise<Faq>;
  updateFaq(id: string, faq: InsertFaq): Promise<Faq | undefined>;
  deleteFaq(id: string): Promise<boolean>;

  // Homepage Content
  getHomepageContent(): Promise<HomepageContent | undefined>;
  updateHomepageContent(content: InsertHomepageContent): Promise<HomepageContent>;

  // Site Settings
  getSiteSettings(): Promise<SiteSettings | undefined>;
  updateSiteSettings(settings: InsertSiteSettings): Promise<SiteSettings>;

  // About Us Content
  getAboutContent(): Promise<AboutContent | undefined>;
  updateAboutContent(content: InsertAboutContent): Promise<AboutContent>;

  // Team Profiles
  getTeamProfiles(): Promise<TeamProfile[]>;
  getActiveTeamProfiles(): Promise<TeamProfile[]>;
  getTeamProfile(id: string): Promise<TeamProfile | undefined>;
  createTeamProfile(profile: InsertTeamProfile): Promise<TeamProfile>;
  updateTeamProfile(id: string, profile: InsertTeamProfile): Promise<TeamProfile | undefined>;
  deleteTeamProfile(id: string): Promise<boolean>;

  // Page Builder - Pages
  getPages(): Promise<Page[]>;
  getPage(id: string): Promise<Page | undefined>;
  getPageBySlug(slug: string): Promise<Page | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: string, page: InsertPage): Promise<Page | undefined>;
  deletePage(id: string): Promise<boolean>;

  // Page Builder - Page Blocks
  getPageBlocks(pageId: string): Promise<PageBlock[]>;
  getPageBlock(id: string): Promise<PageBlock | undefined>;
  createPageBlock(block: InsertPageBlock): Promise<PageBlock>;
  updatePageBlock(id: string, block: InsertPageBlock): Promise<PageBlock | undefined>;
  deletePageBlock(id: string): Promise<boolean>;
  reorderPageBlocks(pageId: string, blockIds: string[]): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // Programs
  async getPrograms(): Promise<Program[]> {
    return await db.select().from(programs).orderBy(desc(programs.createdAt));
  }

  async getProgram(id: string): Promise<Program | undefined> {
    const [program] = await db.select().from(programs).where(eq(programs.id, id));
    return program || undefined;
  }

  async getProgramsByIds(ids: string[]): Promise<Program[]> {
    if (ids.length === 0) return [];
    const { inArray } = await import("drizzle-orm");
    return await db.select().from(programs).where(inArray(programs.id, ids));
  }

  async createProgram(insertProgram: InsertProgram): Promise<Program> {
    const [program] = await db.insert(programs).values(insertProgram).returning();
    return program;
  }

  async updateProgram(id: string, insertProgram: InsertProgram): Promise<Program | undefined> {
    const [updated] = await db
      .update(programs)
      .set(insertProgram)
      .where(eq(programs.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteProgram(id: string): Promise<boolean> {
    const result = await db.delete(programs).where(eq(programs.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Blog Posts
  async getBlogPosts(): Promise<BlogPost[]> {
    return await db.select().from(blogPosts).orderBy(desc(blogPosts.publishedAt));
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return post || undefined;
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const [post] = await db.insert(blogPosts).values(insertPost).returning();
    return post;
  }

  async updateBlogPost(id: string, insertPost: InsertBlogPost): Promise<BlogPost | undefined> {
    const [updated] = await db
      .update(blogPosts)
      .set(insertPost)
      .where(eq(blogPosts.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    const result = await db.delete(blogPosts).where(eq(blogPosts.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Brochure Requests
  async getBrochureRequests(): Promise<BrochureRequest[]> {
    return await db.select().from(brochureRequests).orderBy(desc(brochureRequests.createdAt));
  }

  async createBrochureRequest(insertRequest: InsertBrochureRequest): Promise<BrochureRequest> {
    const [request] = await db.insert(brochureRequests).values(insertRequest).returning();
    return request;
  }

  // Contact Submissions
  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const [submission] = await db.insert(contactSubmissions).values(insertSubmission).returning();
    return submission;
  }

  // Application Submissions
  async getApplicationSubmissions(): Promise<ApplicationSubmission[]> {
    return await db.select().from(applicationSubmissions).orderBy(desc(applicationSubmissions.createdAt));
  }

  async createApplicationSubmission(insertSubmission: InsertApplicationSubmission): Promise<ApplicationSubmission> {
    const [submission] = await db.insert(applicationSubmissions).values(insertSubmission).returning();
    return submission;
  }

  // Faculty
  async getFaculty(): Promise<Faculty[]> {
    return await db.select().from(faculty).orderBy(desc(faculty.createdAt));
  }

  async getFacultyMember(id: string): Promise<Faculty | undefined> {
    const [member] = await db.select().from(faculty).where(eq(faculty.id, id));
    return member || undefined;
  }

  async createFaculty(insertFaculty: InsertFaculty): Promise<Faculty> {
    const [member] = await db.insert(faculty).values(insertFaculty).returning();
    return member;
  }

  async updateFaculty(id: string, insertFaculty: InsertFaculty): Promise<Faculty | undefined> {
    const [updated] = await db
      .update(faculty)
      .set(insertFaculty)
      .where(eq(faculty.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteFaculty(id: string): Promise<boolean> {
    const result = await db.delete(faculty).where(eq(faculty.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Cohorts
  async getCohorts(): Promise<Cohort[]> {
    return await db.select().from(cohorts).orderBy(desc(cohorts.startDate));
  }

  async getCohort(id: string): Promise<Cohort | undefined> {
    const [cohort] = await db.select().from(cohorts).where(eq(cohorts.id, id));
    return cohort || undefined;
  }

  async createCohort(insertCohort: InsertCohort): Promise<Cohort> {
    const [cohort] = await db.insert(cohorts).values(insertCohort).returning();
    return cohort;
  }

  async updateCohort(id: string, insertCohort: InsertCohort): Promise<Cohort | undefined> {
    const [updated] = await db
      .update(cohorts)
      .set(insertCohort)
      .where(eq(cohorts.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteCohort(id: string): Promise<boolean> {
    const result = await db.delete(cohorts).where(eq(cohorts.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    return await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
  }

  async getTestimonial(id: string): Promise<Testimonial | undefined> {
    const [testimonial] = await db.select().from(testimonials).where(eq(testimonials.id, id));
    return testimonial || undefined;
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const [testimonial] = await db.insert(testimonials).values(insertTestimonial).returning();
    return testimonial;
  }

  async updateTestimonial(id: string, insertTestimonial: InsertTestimonial): Promise<Testimonial | undefined> {
    const [updated] = await db
      .update(testimonials)
      .set(insertTestimonial)
      .where(eq(testimonials.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    const result = await db.delete(testimonials).where(eq(testimonials.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Media Assets
  async getMediaAssets(): Promise<MediaAsset[]> {
    return await db.select().from(mediaAssets).orderBy(desc(mediaAssets.uploadedAt));
  }

  async getMediaAsset(id: string): Promise<MediaAsset | undefined> {
    const [asset] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, id));
    return asset || undefined;
  }

  async createMediaAsset(insertAsset: InsertMediaAsset): Promise<MediaAsset> {
    const [asset] = await db.insert(mediaAssets).values(insertAsset).returning();
    return asset;
  }

  async updateMediaAsset(id: string, insertAsset: Partial<InsertMediaAsset>): Promise<MediaAsset | undefined> {
    const [updated] = await db
      .update(mediaAssets)
      .set(insertAsset)
      .where(eq(mediaAssets.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteMediaAsset(id: string): Promise<boolean> {
    const result = await db.delete(mediaAssets).where(eq(mediaAssets.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // FAQs
  async getFaqs(): Promise<Faq[]> {
    return await db.select().from(faqs).orderBy(faqs.category, faqs.order);
  }

  async getFaq(id: string): Promise<Faq | undefined> {
    const [faq] = await db.select().from(faqs).where(eq(faqs.id, id));
    return faq || undefined;
  }

  async createFaq(insertFaq: InsertFaq): Promise<Faq> {
    const [faq] = await db.insert(faqs).values(insertFaq).returning();
    return faq;
  }

  async updateFaq(id: string, insertFaq: InsertFaq): Promise<Faq | undefined> {
    const [updated] = await db
      .update(faqs)
      .set(insertFaq)
      .where(eq(faqs.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteFaq(id: string): Promise<boolean> {
    const result = await db.delete(faqs).where(eq(faqs.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Homepage Content
  async getHomepageContent(): Promise<HomepageContent | undefined> {
    const [content] = await db.select().from(homepageContent).limit(1);
    return content || undefined;
  }

  async updateHomepageContent(insertContent: InsertHomepageContent): Promise<HomepageContent> {
    // Check if content exists
    const existing = await this.getHomepageContent();
    
    if (existing) {
      // Update existing row
      const [updated] = await db
        .update(homepageContent)
        .set({ ...insertContent, updatedAt: new Date() })
        .where(eq(homepageContent.id, existing.id))
        .returning();
      return updated;
    } else {
      // Create new row
      const [created] = await db.insert(homepageContent).values(insertContent).returning();
      return created;
    }
  }

  // Site Settings
  async getSiteSettings(): Promise<SiteSettings | undefined> {
    const [settings] = await db.select().from(siteSettings).limit(1);
    return settings || undefined;
  }

  async updateSiteSettings(insertSettings: InsertSiteSettings): Promise<SiteSettings> {
    // Check if settings exist
    const existing = await this.getSiteSettings();
    
    if (existing) {
      // Update existing row
      const [updated] = await db
        .update(siteSettings)
        .set({ ...insertSettings, updatedAt: new Date() })
        .where(eq(siteSettings.id, existing.id))
        .returning();
      return updated;
    } else {
      // Create new row
      const [created] = await db.insert(siteSettings).values(insertSettings).returning();
      return created;
    }
  }

  // About Us Content
  async getAboutContent(): Promise<AboutContent | undefined> {
    const [content] = await db.select().from(aboutContent).limit(1);
    return content || undefined;
  }

  async updateAboutContent(insertContent: InsertAboutContent): Promise<AboutContent> {
    // Check if content exists
    const existing = await this.getAboutContent();
    
    if (existing) {
      // Update existing row
      const [updated] = await db
        .update(aboutContent)
        .set({ ...insertContent, updatedAt: new Date() })
        .where(eq(aboutContent.id, existing.id))
        .returning();
      return updated;
    } else {
      // Create new row
      const [created] = await db.insert(aboutContent).values(insertContent).returning();
      return created;
    }
  }

  // Team Profiles
  async getTeamProfiles(): Promise<TeamProfile[]> {
    return await db.select().from(teamProfiles).orderBy(teamProfiles.displayOrder, desc(teamProfiles.createdAt));
  }

  async getActiveTeamProfiles(): Promise<TeamProfile[]> {
    return await db.select().from(teamProfiles).where(eq(teamProfiles.active, true)).orderBy(teamProfiles.displayOrder, desc(teamProfiles.createdAt));
  }

  async getTeamProfile(id: string): Promise<TeamProfile | undefined> {
    const [profile] = await db.select().from(teamProfiles).where(eq(teamProfiles.id, id));
    return profile || undefined;
  }

  async createTeamProfile(insertProfile: InsertTeamProfile): Promise<TeamProfile> {
    const [profile] = await db.insert(teamProfiles).values(insertProfile).returning();
    return profile;
  }

  async updateTeamProfile(id: string, insertProfile: InsertTeamProfile): Promise<TeamProfile | undefined> {
    const [updated] = await db
      .update(teamProfiles)
      .set({ ...insertProfile, updatedAt: new Date() })
      .where(eq(teamProfiles.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteTeamProfile(id: string): Promise<boolean> {
    const result = await db.delete(teamProfiles).where(eq(teamProfiles.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Page Builder - Pages
  async getPages(): Promise<Page[]> {
    return await db.select().from(pages).orderBy(desc(pages.createdAt));
  }

  async getPage(id: string): Promise<Page | undefined> {
    const [page] = await db.select().from(pages).where(eq(pages.id, id));
    return page || undefined;
  }

  async getPageBySlug(slug: string): Promise<Page | undefined> {
    const [page] = await db.select().from(pages).where(eq(pages.slug, slug));
    return page || undefined;
  }

  async createPage(insertPage: InsertPage): Promise<Page> {
    const [page] = await db.insert(pages).values(insertPage).returning();
    return page;
  }

  async updatePage(id: string, insertPage: InsertPage): Promise<Page | undefined> {
    const [updated] = await db
      .update(pages)
      .set({ ...insertPage, updatedAt: new Date() })
      .where(eq(pages.id, id))
      .returning();
    return updated || undefined;
  }

  async deletePage(id: string): Promise<boolean> {
    // Also delete all blocks for this page
    await db.delete(pageBlocks).where(eq(pageBlocks.pageId, id));
    const result = await db.delete(pages).where(eq(pages.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Page Builder - Page Blocks
  async getPageBlocks(pageId: string): Promise<PageBlock[]> {
    return await db
      .select()
      .from(pageBlocks)
      .where(eq(pageBlocks.pageId, pageId))
      .orderBy(pageBlocks.order);
  }

  async getPageBlock(id: string): Promise<PageBlock | undefined> {
    const [block] = await db.select().from(pageBlocks).where(eq(pageBlocks.id, id));
    return block || undefined;
  }

  async createPageBlock(insertBlock: InsertPageBlock): Promise<PageBlock> {
    const [block] = await db.insert(pageBlocks).values(insertBlock).returning();
    return block;
  }

  async updatePageBlock(id: string, insertBlock: InsertPageBlock): Promise<PageBlock | undefined> {
    const [updated] = await db
      .update(pageBlocks)
      .set(insertBlock)
      .where(eq(pageBlocks.id, id))
      .returning();
    return updated || undefined;
  }

  async deletePageBlock(id: string): Promise<boolean> {
    const result = await db.delete(pageBlocks).where(eq(pageBlocks.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  async reorderPageBlocks(pageId: string, blockIds: string[]): Promise<boolean> {
    // Update each block's order based on its position in the array
    for (let i = 0; i < blockIds.length; i++) {
      await db
        .update(pageBlocks)
        .set({ order: i })
        .where(eq(pageBlocks.id, blockIds[i]));
    }
    return true;
  }
}

export const storage = new DatabaseStorage();
