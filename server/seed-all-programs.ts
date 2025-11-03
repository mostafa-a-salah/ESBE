/**
 * ESBE Programme Database Seeding Script
 * Seeds all 49 programmes across 3 tracks:
 * - Executive Education: 38 programmes (Lines A-D)
 * - Micro-Credentials: 9 programmes
 * - Corporate Development: 2 programmes
 */

import { db } from './db';
import { programs } from '../shared/schema';

const HERO_PLACEHOLDER = 'HERO_IMAGE_1920x1080_UPLOAD_VIA_MEDIA_LIBRARY';
const THUMB_PLACEHOLDER = 'THUMBNAIL_800x600_UPLOAD_VIA_MEDIA_LIBRARY';

async function seedAllPrograms() {
  console.log('🌱 Starting ESBE programme database seeding...\n');
  
  const allPrograms = [
    // ========== LINE A: TRANSFORMATION LEADERSHIP (6 programmes) ==========
    {
      name: 'Certified Digital Transformation Strategist (CDTS)',
      description: 'This dynamic programme equips participants with the critical tools and frameworks needed to harness the power of digital governance, big data, artificial intelligence (AI), and emerging technologies. With a strong focus on value creation, risk management, and regulatory compliance, this course develops leaders who can translate digital innovations into impactful, sustainable business strategies.',
      shortSummary: 'Master digital governance, AI, and emerging technologies to drive strategic business transformation.',
      track: 'executive', line: 'A', duration: '48 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      overview: 'Participants will explore the transformative power of the Fourth Industrial Revolution (4IR), master the ethical dimensions of digital leadership, and gain a comprehensive understanding of how to implement and scale digital initiatives that drive organisational success.',
      whoShouldAttend: ['C-Suite Executives', 'Board Members', 'Risk & Compliance Professionals', 'Business Unit Heads', 'Finance Leaders', 'Consultants'],
      outcomes: ['Identify GRC principles within digital transformation', 'Evaluate 4IR technology impact', 'Assess AI and data analytics roles', 'Formulate data monetisation strategies', 'Analyse digital transformation implications', 'Integrate GRC into digital strategy'],
      modules: [{ title: 'Foundations of GRC' }, { title: 'Technological Transformations and the 4IR' }, { title: 'Data-Driven Decision Making and AI Integration' }, { title: 'Strategic Data Valuation and Monetisation' }, { title: 'Digital Transformation & National Strategies' }, { title: 'Advanced Digital Governance & Security Strategies' }],
      visible: true, tags: ['Digital Transformation', 'AI', 'GRC', 'Data Analytics'], locations: ['Online', 'London', 'Dubai']
    },
    
    {
      name: 'Certified Financial Fluency Officer (CFFO)',
      description: 'A transformative learning experience designed to equip leaders with advanced financial tools, strategic insights, and the confidence to drive sustainable business success through mastery of budgeting, financial analysis, innovative financing, and risk management.',
      shortSummary: 'Master advanced financial tools, budgeting, and strategic financial decision-making for business leadership.',
      track: 'executive', line: 'A', duration: '48 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Senior Executives', 'Finance Professionals', 'Corporate Strategists', 'Aspiring Finance Leaders'],
      outcomes: ['Explore financial modelling and scenario planning', 'Deep dive into financial statement analysis', 'Discover innovative budgeting methods (NPV, IRR)', 'Optimise capital structure and manage risk', 'Identify equity, debt, and Islamic finance models', 'Build actionable business plans with KPI integration'],
      modules: [{ title: 'Strategic Financial Decision-Making' }, { title: 'Advanced Financial Analysis' }, { title: 'Budgeting & Investment Appraisal' }, { title: 'Financial Resilience & Sustainable Growth' }, { title: 'Innovative Financing Options' }, { title: 'Strategic Planning & KPI Integration' }],
      visible: true, tags: ['Financial Management', 'Budgeting', 'Investment'], locations: ['Online', 'London']
    },
    
    {
      name: 'Certified Fintech Mastery for Inclusion Professional (CFIP)',
      description: 'Designed for forward-thinking professionals and policymakers, this intensive course equips participants with tools to harness fintech solutions driving equitable access to financial services across underserved communities.',
      shortSummary: 'Drive financial inclusion through fintech innovation, digital banking, and RegTech solutions.',
      track: 'executive', line: 'A', duration: '64 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      admissionsRequirements: ['3-5 years experience in relative fields'],
      whoShouldAttend: ['Bank Executives', 'CTOs', 'Government Officials', 'Venture Capitalists', 'Fintech Entrepreneurs', 'NGO Leaders'],
      outcomes: ['Identify how fintech reduces barriers', 'Evaluate digital payments and blockchain potential', 'Design user-centred fintech models', 'Examine global fintech regulations', 'Align fintech with development priorities', 'Apply inclusive fintech principles'],
      modules: [{ title: 'Financial Services Landscape' }, { title: 'Fintech Entrepreneurship' }, { title: 'Fintech Operations' }, { title: 'Fintech Security and Regulations' }, { title: 'Digital Banking Transformation' }, { title: 'Financial Inclusion' }, { title: 'Economic Development' }, { title: 'AI in Fintech' }],
      visible: true, tags: ['Fintech', 'Financial Inclusion', 'Blockchain', 'RegTech'], locations: ['Online', 'Dubai']
    },
    
    {
      name: 'Certified Investment Engineering Officer (CIEO)',
      description: 'A cutting-edge executive programme equipping participants with tools to structure robust investment vehicles, engineer innovative financial solutions, and drive sustainable business growth in dynamic markets.',
      shortSummary: 'Structure investment vehicles, engineer financial solutions, and optimize capital structures for growth.',
      track: 'executive', line: 'A', duration: '64 hours', format: 'Online or Bootcamp', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Investment Professionals', 'C-suite Executives', 'Business Owners', 'Corporate Finance Specialists', 'Financial Advisors', 'Government Officials'],
      outcomes: ['Identify investment structuring principles', 'Deploy capital structure optimization techniques', 'Develop SPVs and holding companies', 'Navigate business restructuring', 'Embed ESG frameworks', 'Manage stakeholder expectations'],
      modules: [{ title: 'Introduction to Investment Structuring' }, { title: 'Investment Landscape' }, { title: 'Legal and Regulatory Framework' }, { title: 'Equity and Debt Structuring' }, { title: 'Hybrid Instruments' }, { title: 'Corporate Structuring' }, { title: 'Financial Considerations' }, { title: 'Advanced Techniques' }, { title: 'Business Engineering' }, { title: 'Case Studies' }],
      visible: true, tags: ['Investment Structuring', 'Corporate Finance', 'ESG'], locations: ['Online', 'London', 'Singapore']
    },
    
    {
      name: 'Certified Leadership Resilience and Sustainability Executive (CLRSE)',
      description: 'Empowers current and emerging leaders to thrive under pressure, drive meaningful change, and lead with purpose through integration of AI and sustainability into leadership practices.',
      shortSummary: 'Build leadership resilience, manage crises effectively, and integrate AI into sustainable leadership.',
      track: 'executive', line: 'A', duration: '48 hours', format: '32 hours online + 16 hours onsite workshop', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Change Agents', 'Sustainability Officers', 'Policymakers', 'Nonprofit Leaders', 'Project Managers', 'Entrepreneurs'],
      outcomes: ['Identify foundational leadership models', 'Develop leadership strategies for uncertainty', 'Cultivate emotional intelligence and resilience', 'Implement change management strategies', 'Leverage AI for digital transformation', 'Build trust and support mental health'],
      modules: [{ title: 'Developing Leadership Skills' }, { title: 'Leadership Resilience' }, { title: 'Leadership in Crisis (Sullenberger Model)' }, { title: 'Two-Day Workshop' }, { title: 'AI in Leadership' }, { title: 'Sustainability in Leadership' }],
      visible: true, tags: ['Leadership', 'Resilience', 'Crisis Management', 'AI', 'Sustainability'], locations: ['Hybrid - Online + Workshop']
    },
    
    {
      name: 'Certified Organisational Psychology Professional (COPP)',
      description: 'Comprehensive exploration of psychological principles shaping workplace dynamics, leadership, team performance, and organisational culture to drive business success.',
      shortSummary: 'Apply organizational psychology to enhance workplace culture, team performance, and employee engagement.',
      track: 'executive', line: 'A', duration: '48 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Team Leaders', 'C-suite Executives', 'Senior Managers', 'Project Managers', 'Organisational Consultants'],
      outcomes: ['Grasp key psychological principles', 'Assess personality traits for team dynamics', 'Analyse social and cultural workplace factors', 'Design motivational strategies', 'Identify and resolve workplace conflict', 'Cultivate ethical leadership practices'],
      modules: [{ title: 'Foundations of I/O Psychology' }, { title: 'Social Dynamics in Organizations' }, { title: 'Optimizing Workplace Environment' }, { title: 'Creating Healthy Work Environments' }, { title: 'Promoting Equity and Ethics' }],
      visible: true, tags: ['Organizational Psychology', 'Leadership', 'Team Dynamics'], locations: ['Online', 'London']
    },
    
    // ========== LINE B: SUSTAINABILITY TRANSITION (15 programmes) ==========
    {
      name: 'Certified Sustainable Development Specialist (CSDS)',
      description: 'In-depth curriculum equipping professionals with skills to lead sustainability initiatives effectively, integrating ESG frameworks like GRI and SASB into core business practices.',
      shortSummary: 'Lead sustainability initiatives and integrate ESG frameworks into business and governance practices.',
      track: 'executive', line: 'B', duration: '60 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Professionals and managers across sectors leading sustainability efforts'],
      outcomes: ['Identify sustainable development scope and principles', 'Analyse global inequality and technology role', 'Integrate ESG frameworks (GRI, SASB)', 'Design SDG-aligned sustainability strategies', 'Apply green growth and resilience thinking', 'Cultivate sustainability transformation leadership'],
      modules: [{ title: 'Introduction to Sustainable Development' }, { title: 'Planetary Boundaries' }, { title: 'Environmental-Economic Dynamics' }, { title: 'Social Equity and Governance' }, { title: 'Achieving the SDGs' }, { title: 'Strategic Pathways' }, { title: 'Measuring SDG Progress' }, { title: 'Resilience Thinking' }, { title: 'Sustainable Business Strategy' }, { title: 'Visionary Leadership' }],
      visible: true, tags: ['Sustainable Development', 'ESG', 'SDGs', 'Resilience'], locations: ['Online', 'London', 'Dubai']
    },
    
    {
      name: 'Certified SDGs Leadership Strategist (CSLS)',
      description: 'In-depth exploration of principles and leadership practices for driving sustainable change across sectors, fostering resilient and inclusive systems.',
      shortSummary: 'Drive transformative sustainability initiatives aligned with global SDGs through ethical leadership.',
      track: 'executive', line: 'B', duration: '36 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Senior Executives', 'ESG Professionals', 'Policymakers', 'NGO Leaders', 'Sustainability Consultants', 'Change Agents'],
      outcomes: ['Apply global sustainability goals to organizational strategies', 'Develop ethical and inclusive leadership practices', 'Address social inequalities through policy innovation', 'Navigate multilateral partnerships for sustainability', 'Lead transformational change initiatives', 'Design long-term legacy and impact strategies'],
      modules: [{ title: 'Strategic Goal Alignment' }, { title: 'Bridging Societal Divides' }, { title: 'Ethical Leadership' }, { title: 'Navigating Multilateralism' }, { title: 'Legacy Building' }, { title: 'Organizational Change' }],
      visible: true, tags: ['SDGs', 'Leadership', 'Ethics', 'Sustainability'], locations: ['Online', 'London']
    },
    
    {
      name: 'Certified ESG Sustainable Banking Specialist (CSBS)',
      description: 'Comprehensive professional certification integrating Environmental, Social, and Governance (ESG) principles into banking operations for new and mid-level banking professionals.',
      shortSummary: 'Integrate ESG principles into banking operations and sustainable finance practices.',
      track: 'executive', line: 'B', duration: '90 hours (48hrs Part 1 + 42hrs Part 2)', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['New Bank Employees', 'Mid-Level Banking Professionals'],
      outcomes: ['Identify ESG components in banking', 'Evaluate sustainable finance instruments (green bonds, social bonds)', 'Identify ESG-related risks and mitigation strategies', 'Apply regulatory frameworks (GRI, SASB, TCFD)', 'Design financial inclusion strategies', 'Explore green digital transformation technologies'],
      modules: [{ title: 'Introduction to Sustainability in Banking' }, { title: 'Sustainable Finance and Development' }, { title: 'Inclusion Implementation' }, { title: 'Green Digital Skills' }, { title: 'Customer Education' }, { title: 'ESG Strategies' }, { title: 'ESG Disclosure and Reporting' }, { title: 'ESG Integration in Analysis' }, { title: 'Aligning with SDGs' }, { title: 'Future Trends' }],
      visible: true, tags: ['ESG', 'Sustainable Banking', 'Green Finance', 'Financial Inclusion'], locations: ['Online', 'Dubai']
    },
    
    {
      name: 'Certified ESG Sustainable Banking Professional (CSBP)',
      description: 'Equips banking professionals with knowledge and skills to integrate ESG principles into banking operations through comprehensive 3-part training (147 hours total).',
      shortSummary: 'Advanced ESG risk management, climate finance, and sustainable credit strategies for banking leaders.',
      track: 'executive', line: 'B', duration: '147 hours (51+48+48hrs)', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      admissionsRequirements: ['Team Leaders & Supervisors with banking experience'],
      whoShouldAttend: ['Team Leaders', 'Supervisors with Banking Experience'],
      outcomes: ['Recognise emerging trends in sustainable finance', 'Draft and present ESG reports aligned with goals', 'Explore advanced ESG assessment methodologies', 'Identify opportunities within ESG risks', 'Gain insights into banking industry ESG risks', 'Analyse real-world ESG case examples', 'Identify financial impacts of ESG risks'],
      modules: [{ title: 'Understanding Financial Risks of ESG' }, { title: 'ESG Risks in Banking' }, { title: 'ESG Risk and Opportunity' }, { title: 'ESG Risk Framework' }, { title: 'ESG Assessment Fundamentals' }, { title: 'ESG Scores' }, { title: 'ESG Reporting' }, { title: 'Change Management' }],
      visible: true, tags: ['ESG Banking', 'Risk Management', 'Climate Finance', 'SME Finance'], locations: ['Online']
    },
    
    {
      name: 'Certified ESG Sustainable Banking Professional - Operational Focus (CSBP-O)',
      description: 'Practice-oriented experience translating ESG principles into tangible action within financial institutions through climate risk management and green banking models.',
      shortSummary: 'Transform bank operations with climate risk management, carbon footprint reduction, and green banking.',
      track: 'executive', line: 'B', duration: '48 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Chief Sustainability Officers', 'Operations Managers', 'Risk Managers', 'Internal Auditors', 'Green Banking Strategists', 'Bank Executives'],
      outcomes: ['Integrate ESG into core banking operations', 'Identify green bank establishment factors', 'Use data-driven emissions assessment tools', 'Apply TCFD best practices for climate risks', 'Lead cultural transformation for sustainability', 'Build transparent ESG reports'],
      modules: [{ title: 'Green Banks' }, { title: 'Integrating ESG Risks' }, { title: 'Climate Risks Management' }, { title: 'Evaluating Climate Change Costs' }, { title: 'Managing Carbon Footprint' }, { title: 'Change Management' }],
      visible: true, tags: ['Green Banking', 'Climate Risk', 'Operational Excellence'], locations: ['Online', 'London']
    },
    
    {
      name: 'Certified ESG Sustainable Banking Professional - SMEs Focus (CSBP-SME)',
      description: 'Equips banking professionals with tools to integrate ESG practices into SME finance, bridging the knowledge gap for sustainable credit strategies.',
      shortSummary: 'ESG risk management and sustainable credit strategies specifically designed for SME finance.',
      track: 'executive', line: 'B', duration: '48 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['SME Relationship Managers', 'Credit Officers', 'ESG Advisors', 'Loan Underwriters', 'Microfinance Leaders', 'Policymakers'],
      outcomes: ['Identify principles of green finance for SMEs', 'Assess ESG risks unique to SMEs', 'Design sustainable credit management strategies', 'Apply advanced sustainable finance practices', 'Lead strategic change management'],
      modules: [{ title: 'Introduction to Sustainable Finance for SMEs' }, { title: 'ESG Risks and Assessments' }, { title: 'Sustainable Credit Management' }, { title: 'Advanced Practices' }, { title: 'Strategic Change Management' }],
      visible: true, tags: ['SME Finance', 'ESG', 'Sustainable Credit'], locations: ['Online']
    },
    
    {
      name: 'Certified Sustainable Healthcare Practices Expert (CSHPE)',
      description: 'Comprehensive training on sustainability in healthcare, equipping professionals to create resilient systems minimising environmental impact while promoting social equity.',
      shortSummary: 'Integrate ESG and sustainability practices into healthcare organizations for resilient operations.',
      track: 'executive', line: 'B', duration: '93 hours online + 16 hours workshop', format: '93hrs online + 16hrs onsite', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Healthcare Executives', 'Facility Managers', 'Medical Professionals', 'Sustainability Officers', 'Healthcare Consultants', 'Policymakers'],
      outcomes: ['Identify principles of sustainable healthcare', 'Lead sustainability initiatives in healthcare', 'Gain knowledge of ESG in healthcare', 'Understand healthcare professional roles in sustainability', 'Apply sustainability to improve efficiency'],
      modules: [{ title: 'ESG Principles in Healthcare' }, { title: 'Embedding ESG' }, { title: 'Global Regulatory Environment' }, { title: 'Sustainable Medical Practices' }, { title: 'Sustainable Value' }, { title: 'Environmental Health Strategies' }, { title: 'COVID-19 Resilience Insights' }, { title: 'Facility Design' }, { title: 'Specialised Topics' }, { title: 'Future Directions' }, { title: 'ESG Strategy Implementation' }, { title: '2-Day Workshop' }],
      visible: true, tags: ['Healthcare Sustainability', 'ESG Healthcare', 'Medical Industry'], locations: ['Hybrid']
    },
    
    {
      name: 'Certified Energy Sustainability Consultant (CESC)',
      description: 'Empowers oil and gas professionals to adapt to regulatory frameworks, lead sustainability transitions, and leverage innovative technologies for long-term impact.',
      shortSummary: 'Lead energy sector sustainability transformation with ESG integration and renewable energy transition.',
      track: 'executive', line: 'B', duration: '134 hours (126 online + 8hrs workshop)', format: '126hrs online + 8hrs workshop', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Industry Executives', 'Project Managers', 'Policymakers', 'Sustainability Officers', 'Engineers'],
      outcomes: ['Define sustainability principles in oil & gas', 'Analyse global sustainability challenges', 'Assess renewable energy integration', 'Create environmental impact mitigation strategies', 'Align practices with UN SDGs', 'Develop GRC frameworks'],
      modules: [{ title: 'Sustainability Principles' }, { title: 'Environmental Management' }, { title: 'Regulatory Dynamics' }, { title: 'Sustainable Energy Technologies' }, { title: 'Resource Management' }, { title: 'Risk Management' }, { title: 'Supply Chain' }, { title: 'Governance' }, { title: 'ESG Reporting' }, { title: 'Energy Economics' }, { title: 'Project Management' }, { title: 'Renewable Finance' }, { title: 'Environmental Law' }, { title: 'Global Markets' }, { title: 'Energy Transition' }, { title: 'Risk Assessment' }, { title: 'MENA Resource Governance' }, { title: 'Strategic Negotiations' }, { title: 'Workshop' }],
      visible: true, tags: ['Energy Sustainability', 'Oil & Gas', 'Renewable Energy'], locations: ['Hybrid']
    },
    
    {
      name: 'Certified COSO ESG Compliance Officer (CCECO)',
      description: 'Equips professionals with skills to integrate ESG principles within GRC frameworks, focusing on risk management, control activities, and sustainable development.',
      shortSummary: 'Master COSO ESG framework for governance, risk management, and regulatory compliance excellence.',
      track: 'executive', line: 'B', duration: '63 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Board Members', 'Senior Executives', 'Compliance Officers', 'Risk Managers', 'Sustainability Officers', 'Financial Professionals', 'Corporate Governance Professionals'],
      outcomes: ['Define and integrate ESGRC framework', 'Design effective ESG strategies', 'Assess and categorise ESG risks', 'Align ESG disclosures with COSO/GRI/TCFD', 'Integrate data analytics and AI', 'Apply change leadership best practices'],
      modules: [{ title: 'ESGRC Reporting Framework' }, { title: 'Board ESG Excellence' }, { title: 'Risk Assessment' }, { title: 'Control Activities' }, { title: 'Information and Communication' }, { title: 'Monitoring Activities' }, { title: 'Regulatory Compliance' }, { title: 'CSRD Reporting' }, { title: 'Business Transformation' }],
      visible: true, tags: ['COSO', 'ESG Compliance', 'GRC', 'Risk Management'], locations: ['Online', 'London']
    },
    
    {
      name: 'Certified Islamic Finance Sustainability Strategist (CIFSS)',
      description: 'Explores how Islamic finance principles advance global sustainable development goals by aligning Shariah-compliant instruments with ESG values and UN SDGs.',
      shortSummary: 'Align Shariah-compliant finance with ESG and SDGs for ethical sustainable development.',
      track: 'executive', line: 'B', duration: '70 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Islamic Finance Professionals', 'Bankers', 'Shariah Scholars', 'ESG Consultants', 'Policymakers', 'Development Finance Professionals', 'Investors'],
      outcomes: ['Analyse Shariah and UN SDG alignment', 'Develop Green Sukuk and Islamic microfinance', 'Apply impact assessment frameworks', 'Leverage fintech for financial inclusion', 'Recommend institutional strategies', 'Position as transformative leader'],
      modules: [{ title: 'SDGs and Islamic Finance Role' }, { title: 'Modes and Institutions' }, { title: 'Impact Investing' }, { title: 'ESG Investing' }, { title: 'Public Finance Recovery' }, { title: 'Islamic Fintech' }, { title: 'Sharia and SDGs' }, { title: 'Green Sukuk Innovation' }, { title: 'Multilateral Perspectives' }],
      visible: true, tags: ['Islamic Finance', 'ESG', 'Sukuk', 'SDGs'], locations: ['Online', 'Dubai']
    },
    
    {
      name: 'Certified Energy & Mining Chief Sustainability Strategy Officer (CEMCSO)',
      description: 'Rigorous executive development for senior professionals in energy and mining sectors focusing on decarbonisation, ESG integration, and climate-resilient transformation.',
      shortSummary: 'Executive sustainability leadership for energy and mining sectors with ESG and decarbonisation focus.',
      track: 'executive', line: 'B', duration: '80 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Government Officials', 'Mining Executives', 'CSOs', 'ESG Directors', 'Energy Transition Leaders', 'Corporate Strategy Leaders', 'Policy Makers'],
      outcomes: ['Lead enterprise-wide sustainability transformations', 'Apply ESG standards across operations', 'Formulate decarbonisation and net-zero strategies', 'Implement governance and sustainability KPIs', 'Redesign procurement through circular economy', 'Leverage TCFD/GRI reporting standards'],
      modules: [{ title: 'Foundations of Sustainability' }, { title: 'Global Certifications' }, { title: 'ESG Reporting Frameworks' }, { title: 'Strategy Design' }, { title: 'Renewable Energy & Hydrogen' }, { title: 'Decarbonisation & Carbon Markets' }, { title: 'Digital Sustainability' }, { title: 'Governance & Ethics' }, { title: 'Regional Policy Alignment' }],
      visible: true, tags: ['Energy', 'Mining', 'Decarbonisation', 'ESG Strategy'], locations: ['Online', 'Dubai']
    },
    
    {
      name: 'Certified Finance & Investment Green Strategist (CFIGS)',
      description: 'Provides hands-on expertise in ESG risk management, sustainable investment screening, green financial instruments, and regulatory frameworks.',
      shortSummary: 'ESG investment strategies, green finance instruments, and sustainable portfolio management expertise.',
      track: 'executive', line: 'B', duration: '69 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Asset Managers', 'Portfolio Strategists', 'ESG Specialists', 'CFOs', 'Risk Officers', 'Climate Finance Professionals', 'Regulators', 'Consultants'],
      outcomes: ['Develop sustainable portfolios using ESG integration', 'Use real-time ESG data and rating tools', 'Navigate global disclosure requirements (SFDR, TCFD)', 'Apply impact measurement frameworks (IRIS+, GIIN)', 'Leverage AI and blockchain for ESG', 'Employ blended finance and green bonds'],
      modules: [{ title: 'Sustainable Investing Strategies' }, { title: 'Key Organisations and Tools' }, { title: 'ESG Data and Analytics' }, { title: 'Asset Pricing and Portfolio Management' }, { title: 'Impact Metrics' }, { title: 'Diversity of ESG Products' }, { title: 'Unlocking Investment' }],
      visible: true, tags: ['Green Finance', 'ESG Investment', 'Sustainable Portfolios'], locations: ['Online', 'London', 'Singapore']
    },

    // Placeholder programmes (not yet developed) - Line B
    { name: 'Certified Behavioural & Macroeconomic Sustainability Strategist (CBMSS)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'B', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Sustainability', 'Economics'], locations: [] },
    { name: 'Certified Sustainable Construction & Real Estate Professional (CSCRP)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'B', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Construction', 'Real Estate', 'Sustainability'], locations: [] },
    { name: 'Certified Financial Chief Sustainability Strategy Officer (CFCSSO)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'B', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Finance', 'Sustainability'], locations: [] },
    { name: 'Certified Healthcare & Medical Chief Sustainability Strategy Officer (CHMCSO)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'B', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Healthcare', 'Sustainability'], locations: [] },
    { name: 'Certified Tech for Sustainable Growth Analyst (CTSGA)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'B', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Technology', 'Sustainability'], locations: [] },
    { name: 'Certified Education Transformation for Sustainability Expert (CETSE)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'B', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Education', 'Sustainability'], locations: [] },
    
    // ========== LINE C: HEALTHCARE & MEDICAL EXCELLENCE (10 programmes) ==========
    {
      name: 'Certified Digital Transformation Strategist in Healthcare (CDTSH)',
      description: 'Comprehensive curriculum empowering healthcare professionals to understand and implement digital transformation, focusing on technological advancements, operational efficiencies, and patient-centred care improvements.',
      shortSummary: 'Drive digital healthcare transformation with AI, IoT, telemedicine, and value-based care strategies.',
      track: 'executive', line: 'C', duration: '120 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Healthcare Executives', 'Hospital Administrators', 'Clinicians', 'Health IT Professionals', 'Policy Makers', 'Insurance Leaders', 'Digital Health Entrepreneurs'],
      outcomes: ['Formulate digital innovation strategies', 'Integrate AI, IoT, blockchain, cloud computing', 'Design patient-centred digital journeys', 'Implement digital ethics and cybersecurity frameworks', 'Apply health economics and HTA tools', 'Navigate resistance using change management'],
      modules: [{ title: 'Introduction to Digital Transformation' }, { title: 'Digital Disruption in Pharma' }, { title: 'Health 4.0 Technologies' }, { title: 'E-Health Integration' }, { title: 'Telemedicine in COVID Era' }, { title: 'Healthcare Insurance Digitisation' }, { title: 'Digital Patient Experience' }, { title: 'Value-Based Healthcare' }, { title: 'Digital Healthcare Governance' }, { title: 'Hospital Operations Transformation' }, { title: 'Transition Strategy' }],
      visible: true, tags: ['Digital Health', 'Healthcare Transformation', 'AI in Healthcare'], locations: ['Online', 'London']
    },
    
    {
      name: 'Certified Disaster & Emergency Management Professional (CEMP)',
      description: 'Intensive programme equipping professionals with essential competencies to lead, coordinate, and manage disaster preparedness, response, recovery, and mitigation across all hazard types.',
      shortSummary: 'Master disaster preparedness, emergency response, and crisis management across all hazard types.',
      track: 'executive', line: 'C', duration: '96 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Emergency Medical Services Professionals', 'Hospital Administrators', 'Public Health Officers', 'Disaster Risk Managers', 'Military Medical Teams', 'NGO Workers', 'Government Officials'],
      outcomes: ['Formulate all-hazards disaster preparedness strategies', 'Coordinate multi-agency response operations', 'Manage public health emergencies and mass casualties', 'Navigate legal and ethical responsibilities', 'Leverage AI, GIS, and advanced medical tools', 'Deliver trauma-informed care and recovery'],
      modules: [{ title: 'Foundations of Emergency Management' }, { title: 'Disaster Preparedness Planning' }, { title: 'Emergency Response Operations' }, { title: 'Public Health Emergencies' }, { title: 'Incident Command Systems' }, { title: 'Crisis Communication' }, { title: 'Mass Casualty Management' }, { title: 'Recovery and Resilience' }, { title: 'Technology in Emergency Management' }, { title: 'Legal and Ethical Frameworks' }],
      visible: true, tags: ['Emergency Management', 'Disaster Preparedness', 'Crisis Response'], locations: ['Online', 'Dubai']
    },
    
    {
      name: 'Certified Sustainable Public Health Expert (CSPHE)',
      description: 'Equips healthcare workers with essential knowledge and skills to integrate sustainable practices into public health efforts, covering epidemiology, biostatistics, and prevention science.',
      shortSummary: 'Integrate sustainable practices into public health systems for long-term population health resilience.',
      track: 'executive', line: 'C', duration: '123 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Public Health Professionals', 'Healthcare Administrators', 'Clinicians', 'Policy-makers', 'NGO Leaders', 'Health Educators', 'Healthcare Consultants'],
      outcomes: ['Identify public health system functions', 'Apply data-driven tools for intervention design', 'Design comprehensive prevention strategies', 'Integrate SDGs with health strategies', 'Harness technology for adaptive health models', 'Employ epidemiological analysis for policy'],
      modules: [{ title: 'Foundational Public Health' }, { title: 'Basics of Epidemiology' }, { title: 'Non-Communicable Diseases' }, { title: 'Healthcare System Structure' }, { title: 'Healthcare Organization Management' }, { title: 'System Preparedness' }, { title: 'Global Public Health' }, { title: 'Evidence-Based Healthcare' }, { title: 'Health Economics' }, { title: 'Environment and Health' }, { title: 'Public Health in 21st Century' }],
      visible: true, tags: ['Public Health', 'Epidemiology', 'Sustainability', 'Global Health'], locations: ['Online', 'London']
    },
    
    {
      name: 'Certified Healthcare Risk Management Professional (CHRMP)',
      description: 'Equips healthcare professionals with essential skills to manage and mitigate risks within healthcare organizations, covering ESG principles, operational, legal, and financial risks.',
      shortSummary: 'Comprehensive healthcare risk management with ESG integration and patient safety focus.',
      track: 'executive', line: 'C', duration: '108 hours', format: 'Online or In-Person', tuition: null,
      language: 'English', credential: 'In Progress - CPD Certification Pending', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Healthcare Professionals', 'Hospital Administrators', 'Risk Officers', 'Health Policymakers', 'Quality Managers', 'ESG Leads'],
      outcomes: ['Design comprehensive risk management systems', 'Apply advanced risk assessment techniques (RCA, FMEA)', 'Develop crisis and contingency plans', 'Strengthen documentation and compliance', 'Leverage digital health tools for risk trends', 'Champion culture of risk awareness'],
      modules: [{ title: 'Essentials in Healthcare Risk Management' }, { title: 'Risk Management in Action' }, { title: 'Applications in Healthcare' }, { title: 'Advanced Forum' }, { title: 'ESG Risk Management in Healthcare' }],
      visible: true, tags: ['Risk Management', 'Healthcare Safety', 'ESG Healthcare'], locations: ['Online']
    },
    
    // Placeholder programmes (not yet developed) - Line C
    { name: 'Certified Healthcare Excellence Expert (CHEE)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'C', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Healthcare Excellence'], locations: [] },
    { name: 'Certified Integrative Nursing Professional (CINP)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'C', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Nursing'], locations: [] },
    { name: 'Certified Pharmacy Management Executive (CPME)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'C', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Pharmacy Management'], locations: [] },
    { name: 'Certified Healthcare Sustainability Expert (CHSE)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'C', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Healthcare', 'Sustainability'], locations: [] },
    { name: 'Certified Financial Officer in Healthcare (CFOH)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'C', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Healthcare Finance'], locations: [] },
    { name: 'Certified Nursing Care Plan Specialist (CNCPS)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'C', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Nursing'], locations: [] },
    
    // ========== LINE D: FINANCIAL RISK MANAGEMENT (7 programmes - ALL PLACEHOLDERS) ==========
    { name: 'Certified Risk Management in Financial Markets Professional (CRMFP)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'D', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Financial Markets', 'Risk Management'], locations: [] },
    { name: 'Certified Banking Risk Management Professional (CBRMP)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'D', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Banking', 'Risk Management'], locations: [] },
    { name: 'Certified Fintech Risk Management Professional (CFRMP)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'D', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Fintech', 'Risk Management'], locations: [] },
    { name: 'Certified Credit Risk Management Officer (CCRMO)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'D', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Credit Risk'], locations: [] },
    { name: 'Certified Investment Risk Management Officer (CIRMO)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'D', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Investment Risk'], locations: [] },
    { name: 'Certified Islamic Finance Risk Management Professional (CIFRMP)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'D', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Islamic Finance', 'Risk Management'], locations: [] },
    { name: 'Certified Insurance Risk Manager (CIRM)', description: 'This programme is currently in development. Details will be available soon. Please contact us for more information about this upcoming executive education opportunity.', shortSummary: 'Programme in development - Coming Soon', track: 'executive', line: 'D', duration: 'TBD', format: 'TBD', tuition: null, language: 'English', credential: 'TBD', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Insurance', 'Risk Management'], locations: [] },
    
    // ========== MICRO-CREDENTIALS (9 programmes - 6 VISIBLE) ==========
    {
      name: 'Strategic Marketing Essentials',
      description: 'Build essential marketing capabilities for modern business leaders. This UK CPD-certified micro-credential covers strategic marketing frameworks, digital marketing channels, brand positioning, and customer-centric strategies that drive business growth.',
      shortSummary: 'Master strategic marketing fundamentals with UK CPD certification in 24 hours.',
      track: 'microcredentials', duration: '24 hours', format: 'Online', tuition: '£1,200',
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Marketing Managers', 'Business Development Professionals', 'Entrepreneurs', 'Product Managers', 'Digital Marketing Specialists'],
      outcomes: ['Develop comprehensive marketing strategies', 'Analyze market trends and consumer behavior', 'Create effective digital marketing campaigns', 'Build strong brand positioning', 'Measure marketing ROI'],
      modules: [{ title: 'Marketing Strategy Fundamentals' }, { title: 'Digital Marketing Channels' }, { title: 'Brand Management' }, { title: 'Customer Analytics' }],
      visible: true, tags: ['Marketing', 'Strategy'], locations: ['Online']
    },
    {
      name: 'Data-Driven Decision Making',
      description: 'Harness the power of data to make informed business decisions. This UK CPD-certified programme teaches executives how to collect, analyze, and interpret data to drive strategic choices and operational improvements.',
      shortSummary: 'Transform data into strategic insights with UK CPD-certified analytics training.',
      track: 'microcredentials', duration: '20 hours', format: 'Online', tuition: '£1,000',
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Business Analysts', 'Operations Managers', 'Strategy Consultants', 'Department Heads', 'C-Level Executives'],
      outcomes: ['Apply data analysis frameworks', 'Use visualization tools effectively', 'Make evidence-based decisions', 'Identify key performance metrics', 'Communicate data insights clearly'],
      modules: [{ title: 'Data Analytics Fundamentals' }, { title: 'Business Intelligence Tools' }, { title: 'Statistical Analysis for Managers' }, { title: 'Data Visualization' }],
      visible: true, tags: ['Data Analytics', 'Decision Making'], locations: ['Online']
    },
    {
      name: 'Digital Leadership Fundamentals',
      description: 'Lead effectively in the digital age. This UK CPD-certified micro-credential equips leaders with essential skills to navigate digital transformation, manage remote teams, and leverage technology for competitive advantage.',
      shortSummary: 'Lead digital transformation with UK CPD-certified leadership fundamentals.',
      track: 'microcredentials', duration: '28 hours', format: 'Online', tuition: '£1,400',
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Senior Managers', 'Team Leaders', 'IT Directors', 'Digital Transformation Officers', 'HR Professionals'],
      outcomes: ['Lead digital transformation initiatives', 'Manage distributed teams effectively', 'Build digital culture', 'Adopt emerging technologies strategically', 'Drive innovation through technology'],
      modules: [{ title: 'Digital Leadership Essentials' }, { title: 'Managing Remote Teams' }, { title: 'Technology Strategy' }, { title: 'Digital Culture Building' }],
      visible: true, tags: ['Leadership', 'Digital Transformation'], locations: ['Online']
    },
    {
      name: 'Financial Literacy for Professionals',
      description: 'Master essential financial concepts for better business decisions. This UK CPD-certified programme demystifies financial statements, budgeting, and forecasting for non-finance professionals across all industries.',
      shortSummary: 'Build financial acumen with UK CPD-certified essentials for professionals.',
      track: 'microcredentials', duration: '22 hours', format: 'Online', tuition: '£1,100',
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Non-Finance Managers', 'Entrepreneurs', 'Project Managers', 'Operations Leaders', 'Business Owners'],
      outcomes: ['Read and interpret financial statements', 'Create effective budgets', 'Perform financial analysis', 'Understand cash flow management', 'Make sound financial decisions'],
      modules: [{ title: 'Financial Statements Fundamentals' }, { title: 'Budgeting and Forecasting' }, { title: 'Financial Analysis' }, { title: 'Cash Flow Management' }],
      visible: true, tags: ['Finance', 'Business Fundamentals'], locations: ['Online']
    },
    {
      name: 'Project Management Essentials',
      description: 'Deliver projects successfully on time and within budget. This UK CPD-certified micro-credential covers essential project management frameworks, agile methodologies, and stakeholder management techniques.',
      shortSummary: 'Master project delivery with UK CPD-certified PM essentials.',
      track: 'microcredentials', duration: '26 hours', format: 'Online', tuition: '£1,300',
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Project Managers', 'Team Leads', 'Business Analysts', 'Product Owners', 'Operations Managers'],
      outcomes: ['Apply project management frameworks', 'Use agile and waterfall methodologies', 'Manage project resources effectively', 'Control scope and mitigate risks', 'Engage stakeholders successfully'],
      modules: [{ title: 'Project Management Frameworks' }, { title: 'Agile Methodologies' }, { title: 'Resource and Risk Management' }, { title: 'Stakeholder Engagement' }],
      visible: true, tags: ['Project Management', 'Agile'], locations: ['Online']
    },
    {
      name: 'Sustainability for Business',
      description: 'Integrate sustainability into business strategy. This UK CPD-certified programme teaches executives how to implement sustainable practices, measure ESG impact, and create long-term value for stakeholders.',
      shortSummary: 'Drive sustainable business with UK CPD-certified ESG fundamentals.',
      track: 'microcredentials', duration: '24 hours', format: 'Online', tuition: '£1,200',
      language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Sustainability Officers', 'Corporate Strategy Leaders', 'Operations Managers', 'Supply Chain Professionals', 'CSR Managers'],
      outcomes: ['Develop sustainability strategies', 'Measure ESG performance', 'Implement circular economy principles', 'Engage stakeholders on sustainability', 'Drive sustainable innovation'],
      modules: [{ title: 'Sustainability Fundamentals' }, { title: 'ESG Measurement' }, { title: 'Circular Economy' }, { title: 'Sustainable Innovation' }],
      visible: true, tags: ['Sustainability', 'ESG'], locations: ['Online']
    },
    
    // Placeholder micro-credentials (not yet developed)
    { name: 'Innovation and Entrepreneurship', description: 'This UK CPD-certified micro-credential is currently in development. Details will be available soon. Please contact us for more information about this upcoming programme.', shortSummary: 'UK CPD Certified micro-credential - Coming Soon', track: 'microcredentials', duration: 'TBD', format: 'Online', tuition: null, language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Entrepreneurship'], locations: [] },
    { name: 'Communication and Influence', description: 'This UK CPD-certified micro-credential is currently in development. Details will be available soon. Please contact us for more information about this upcoming programme.', shortSummary: 'UK CPD Certified micro-credential - Coming Soon', track: 'microcredentials', duration: 'TBD', format: 'Online', tuition: null, language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Communication'], locations: [] },
    { name: 'Negotiation Skills Masterclass', description: 'This UK CPD-certified micro-credential is currently in development. Details will be available soon. Please contact us for more information about this upcoming programme.', shortSummary: 'UK CPD Certified micro-credential - Coming Soon', track: 'microcredentials', duration: 'TBD', format: 'Online', tuition: null, language: 'English', credential: 'UK CPD Certified', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER, visible: false, tags: ['Negotiation'], locations: [] },
    
    // ========== CORPORATE DEVELOPMENT (5 programmes - ALL VISIBLE) ==========
    {
      name: 'Executive Leadership Development Programme',
      description: 'Transform your leadership team with this comprehensive corporate development programme designed for C-suite executives. Build strategic thinking, enhance decision-making capabilities, and foster a high-performance culture across your organization.',
      shortSummary: 'Tailored executive leadership development for C-suite transformation.',
      track: 'corporate', duration: '6-12 months', format: 'Hybrid', tuition: 'Custom Pricing',
      language: 'English / Arabic', credential: 'ESBE Certificate of Completion', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['C-Level Executives', 'Board Members', 'Senior Leadership Teams', 'Business Unit Heads'],
      outcomes: ['Develop strategic vision and execution capabilities', 'Build high-performance leadership teams', 'Drive organizational transformation', 'Enhance executive decision-making', 'Create sustainable competitive advantage'],
      modules: [{ title: 'Strategic Leadership' }, { title: 'Change Management' }, { title: 'Executive Communication' }, { title: 'Innovation Leadership' }, { title: 'Organizational Design' }],
      visible: true, tags: ['Leadership', 'C-Suite', 'Strategy'], locations: ['Dubai', 'Riyadh', 'London', 'On-site']
    },
    {
      name: 'Corporate Digital Transformation Programme',
      description: 'Accelerate your organization\'s digital journey with this comprehensive transformation programme. Equip your teams with the skills, frameworks, and mindsets needed to thrive in the digital economy.',
      shortSummary: 'End-to-end digital transformation for forward-thinking organizations.',
      track: 'corporate', duration: '8-16 weeks', format: 'Hybrid', tuition: 'Custom Pricing',
      language: 'English / Arabic', credential: 'ESBE Certificate of Completion', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Digital Transformation Teams', 'IT Leadership', 'Innovation Officers', 'Business Unit Leaders'],
      outcomes: ['Design and execute digital transformation roadmaps', 'Build digital capabilities across teams', 'Implement agile working methods', 'Leverage emerging technologies', 'Measure digital transformation ROI'],
      modules: [{ title: 'Digital Strategy' }, { title: 'Technology Adoption' }, { title: 'Agile Transformation' }, { title: 'Data-Driven Culture' }, { title: 'Change Leadership' }],
      visible: true, tags: ['Digital Transformation', 'Innovation', 'Technology'], locations: ['Dubai', 'Riyadh', 'On-site']
    },
    {
      name: 'Team Performance & Excellence Programme',
      description: 'Unlock your team\'s full potential with this practical programme focused on collaboration, productivity, and performance excellence. Ideal for organizations looking to enhance middle management capabilities and team effectiveness.',
      shortSummary: 'Build high-performing teams with practical leadership development.',
      track: 'corporate', duration: '4-8 weeks', format: 'In-Person', tuition: 'Custom Pricing',
      language: 'English / Arabic', credential: 'ESBE Certificate of Completion', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Middle Managers', 'Team Leaders', 'Department Heads', 'Project Managers'],
      outcomes: ['Enhance team collaboration and communication', 'Apply performance management best practices', 'Build coaching and feedback capabilities', 'Improve decision-making processes', 'Foster accountability and ownership'],
      modules: [{ title: 'Team Leadership Essentials' }, { title: 'Performance Management' }, { title: 'Coaching Skills' }, { title: 'Conflict Resolution' }],
      visible: true, tags: ['Team Development', 'Management', 'Performance'], locations: ['Dubai', 'Riyadh', 'Cairo', 'On-site']
    },
    {
      name: 'Sustainability & ESG Corporate Programme',
      description: 'Embed sustainability across your organization with this comprehensive ESG programme. Align your business strategy with sustainable development goals, build ESG capabilities, and create measurable impact.',
      shortSummary: 'Integrate ESG excellence into your corporate strategy and operations.',
      track: 'corporate', duration: '6-10 weeks', format: 'Hybrid', tuition: 'Custom Pricing',
      language: 'English / Arabic', credential: 'ESBE Certificate of Completion', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Sustainability Teams', 'ESG Officers', 'Corporate Strategy Leaders', 'Operations Managers', 'Board Members'],
      outcomes: ['Develop comprehensive ESG strategies', 'Measure and report sustainability metrics', 'Implement circular economy practices', 'Engage stakeholders on ESG priorities', 'Drive sustainable innovation'],
      modules: [{ title: 'ESG Strategy & Governance' }, { title: 'Climate Action & Net-Zero' }, { title: 'Sustainable Supply Chains' }, { title: 'ESG Reporting' }, { title: 'Stakeholder Engagement' }],
      visible: true, tags: ['Sustainability', 'ESG', 'Corporate Strategy'], locations: ['Dubai', 'Riyadh', 'London', 'On-site']
    },
    {
      name: 'Strategic Sales & Business Development Programme',
      description: 'Elevate your commercial teams with this results-driven programme focused on strategic selling, business development, and customer relationship management for B2B and enterprise environments.',
      shortSummary: 'Transform sales teams with strategic selling and business development skills.',
      track: 'corporate', duration: '5-8 weeks', format: 'Hybrid', tuition: 'Custom Pricing',
      language: 'English / Arabic', credential: 'ESBE Certificate of Completion', heroImage: HERO_PLACEHOLDER, thumbnailImage: THUMB_PLACEHOLDER,
      whoShouldAttend: ['Sales Leaders', 'Business Development Teams', 'Account Managers', 'Commercial Directors'],
      outcomes: ['Apply strategic selling frameworks', 'Build and manage client relationships', 'Develop business development strategies', 'Negotiate complex deals effectively', 'Leverage CRM and sales analytics'],
      modules: [{ title: 'Strategic Selling' }, { title: 'Business Development' }, { title: 'Negotiation Mastery' }, { title: 'Client Relationship Management' }],
      visible: true, tags: ['Sales', 'Business Development', 'Commercial'], locations: ['Dubai', 'Riyadh', 'On-site']
    }
  ];

  try {
    let count = 0;
    for (const program of allPrograms) {
      await db.insert(programs).values(program);
      count++;
      console.log(`✓ [${count}/${allPrograms.length}] ${program.name}`);
    }
    
    console.log(`\n✅ Successfully seeded all ${allPrograms.length} programmes!`);
    console.log('\nBreakdown:');
    console.log(`  Line A (Transformation Leadership): ${allPrograms.filter(p => p.line === 'A').length} programmes`);
    console.log(`  Line B (Sustainability Transition): ${allPrograms.filter(p => p.line === 'B').length} programmes`);
    console.log(`  Line C (Healthcare & Medical): ${allPrograms.filter(p => p.line === 'C').length} programmes`);
    console.log(`  Line D (Financial Risk): ${allPrograms.filter(p => p.line === 'D').length} programmes`);
    console.log(`  Micro-Credentials: ${allPrograms.filter(p => p.track === 'microcredentials').length} programmes`);
    console.log(`  Corporate Development: ${allPrograms.filter(p => p.track === 'corporate').length} programmes`);
    console.log(`\nVisible programmes: ${allPrograms.filter(p => p.visible).length}/${allPrograms.length}`);
    
  } catch (error) {
    console.error('❌ Error seeding programmes:', error);
    throw error;
  }
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedAllPrograms()
    .then(() => {
      console.log('\n🎉 Database seeding complete!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Seeding failed:', error);
      process.exit(1);
    });
}

export { seedAllPrograms };
