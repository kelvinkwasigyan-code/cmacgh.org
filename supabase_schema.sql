-- ==============================================================================
-- C-MAC GHANA: SUPABASE DATABASE SCHEMA & STORAGE SETUP
-- Project: https://utbekobzypxxtyrvnjbd.supabase.co
-- ==============================================================================
-- Run this SQL in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/utbekobzypxxtyrvnjbd/sql/new
-- ==============================================================================

-- 1. PUBLICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.publications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    authors TEXT NOT NULL,
    journal TEXT NOT NULL,
    year INTEGER NOT NULL DEFAULT EXTRACT(YEAR FROM CURRENT_DATE),
    category TEXT NOT NULL DEFAULT 'Medical AI',
    doi_url TEXT,
    pdf_url TEXT,
    abstract TEXT,
    tags TEXT[] DEFAULT ARRAY[]::TEXT[],
    citations_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. RESEARCH PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.research_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'medical',
    badge_label TEXT NOT NULL DEFAULT 'Medical Computing',
    description TEXT NOT NULL,
    image_url TEXT NOT NULL DEFAULT '/real-precision-agriculture.png',
    technologies TEXT[] DEFAULT ARRAY['Python', 'PyTorch']::TEXT[],
    dataset_summary TEXT,
    metrics_summary TEXT,
    status TEXT NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);



-- 3. OUR WORK IN ACTION (FIELD DEPLOYMENTS - CLEAN)
CREATE TABLE IF NOT EXISTS public.work_in_action (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Agro Computing',
    badge TEXT NOT NULL DEFAULT 'Active Pilot Farm',
    location TEXT NOT NULL DEFAULT '📍 Eastern Region, Ghana',
    description TEXT NOT NULL,
    image_url TEXT NOT NULL DEFAULT '/client-Agrotech.jpeg',
    testimonial_quote TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. MENTORSHIP ANNOUNCEMENTS TABLE (cohort banners & mentorship settings)
CREATE TABLE IF NOT EXISTS public.announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    cohort_name TEXT DEFAULT 'Cohort 2026',
    is_mentorship_open BOOLEAN DEFAULT true,
    deadline_date DATE,
    announcement_text TEXT,
    link_url TEXT DEFAULT '/mentorship.html',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. MARQUEE ANNOUNCEMENTS TABLE (dynamic scrolling top bar items)
CREATE TABLE IF NOT EXISTS public.marquee_announcements (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    text TEXT NOT NULL,
    link_text TEXT,
    link_url TEXT,
    is_active BOOLEAN DEFAULT true NOT NULL
);

-- 6. FORM SUBMISSIONS TABLE (Contact Support and Mentorship)
CREATE TABLE IF NOT EXISTS public.form_submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    form_type TEXT NOT NULL, -- e.g., 'support', 'mentorship'
    sender_name TEXT NOT NULL,
    sender_email TEXT NOT NULL,
    subject_or_program TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'pending' NOT NULL
);

-- ==============================================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.work_in_action ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marquee_announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running
DROP POLICY IF EXISTS "Public Read WorkInAction" ON public.work_in_action;
DROP POLICY IF EXISTS "Public All WorkInAction" ON public.work_in_action;

DROP POLICY IF EXISTS "Public Read Publications" ON public.publications;
DROP POLICY IF EXISTS "Public Read Projects" ON public.research_projects;
DROP POLICY IF EXISTS "Public Read Announcements" ON public.announcements;

DROP POLICY IF EXISTS "Public All Publications" ON public.publications;
DROP POLICY IF EXISTS "Public All Projects" ON public.research_projects;
DROP POLICY IF EXISTS "Public All Announcements" ON public.announcements;

DROP POLICY IF EXISTS "RBAC Manage Publications" ON public.publications;
DROP POLICY IF EXISTS "RBAC Manage Projects" ON public.research_projects;
DROP POLICY IF EXISTS "RBAC Manage Announcements" ON public.announcements;

-- Marquee announcements policies
DROP POLICY IF EXISTS "Public Read Active Marquee" ON public.marquee_announcements;
DROP POLICY IF EXISTS "Auth Insert Marquee" ON public.marquee_announcements;
DROP POLICY IF EXISTS "Auth Update Marquee" ON public.marquee_announcements;
DROP POLICY IF EXISTS "Auth Delete Marquee" ON public.marquee_announcements;
DROP POLICY IF EXISTS "RBAC Insert Marquee" ON public.marquee_announcements;
DROP POLICY IF EXISTS "RBAC Update Marquee" ON public.marquee_announcements;
DROP POLICY IF EXISTS "RBAC Delete Marquee" ON public.marquee_announcements;

-- Form Submissions policies
DROP POLICY IF EXISTS "Public Insert Form Submissions" ON public.form_submissions;
DROP POLICY IF EXISTS "RBAC Read Form Submissions" ON public.form_submissions;
DROP POLICY IF EXISTS "RBAC Update Form Submissions" ON public.form_submissions;

-- Allow Public Read
CREATE POLICY "Public Read WorkInAction" ON public.work_in_action FOR SELECT USING (true);
CREATE POLICY "Public Read Publications" ON public.publications FOR SELECT USING (true);
CREATE POLICY "Public Read Projects" ON public.research_projects FOR SELECT USING (true);
CREATE POLICY "Public Read Announcements" ON public.announcements FOR SELECT USING (true);

-- Require Admin or Manager for full access (CRUD)
CREATE POLICY "Public All WorkInAction" ON public.work_in_action FOR ALL USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager')) WITH CHECK ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));
CREATE POLICY "RBAC Manage Publications" ON public.publications FOR ALL USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager')) WITH CHECK ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));
CREATE POLICY "RBAC Manage Projects" ON public.research_projects FOR ALL USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager')) WITH CHECK ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));
CREATE POLICY "RBAC Manage Announcements" ON public.announcements FOR ALL USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager')) WITH CHECK ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));

-- Add is_archived column to research_projects (safe to re-run)
ALTER TABLE public.research_projects ADD COLUMN IF NOT EXISTS is_archived BOOLEAN DEFAULT false;

-- Explicit authenticated-only UPDATE & DELETE policies for research_projects
DROP POLICY IF EXISTS "Auth Update Projects" ON public.research_projects;
DROP POLICY IF EXISTS "Auth Delete Projects" ON public.research_projects;
-- Note: Replaced by RBAC policies above

CREATE POLICY "Public Read Active Marquee" ON public.marquee_announcements
  FOR SELECT USING (is_active = true);

CREATE POLICY "RBAC Insert Marquee" ON public.marquee_announcements
  FOR INSERT WITH CHECK ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));

CREATE POLICY "RBAC Update Marquee" ON public.marquee_announcements
  FOR UPDATE USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));

CREATE POLICY "RBAC Delete Marquee" ON public.marquee_announcements
    FOR DELETE USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));

CREATE POLICY "RBAC Select Marquee" ON public.marquee_announcements
    FOR SELECT USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));

-- ------------------------------------------------------------------------------
-- Form Submissions
-- ------------------------------------------------------------------------------
CREATE POLICY "Public Insert Form Submissions" ON public.form_submissions
    FOR INSERT WITH CHECK (true);

CREATE POLICY "RBAC Read Form Submissions" ON public.form_submissions
    FOR SELECT USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));

CREATE POLICY "RBAC Update Form Submissions" ON public.form_submissions
    FOR UPDATE USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'))
    WITH CHECK ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager'));

-- ==============================================================================
-- 7. INITIAL SEED DATA
-- ==============================================================================
INSERT INTO public.publications (title, authors, journal, year, category, doi_url, pdf_url, tags) VALUES
(
    'Deep Learning Architecture for Automated Iron Deficiency Anemia Screening in Pediatric Cohorts Using Conjunctival Images',
    'Justice Williams Asare, Nana Akwasi Asare, Emmanuel Akwah Kyei',
    'IEEE Transactions on Medical Robotics and Informatics',
    2025,
    'Medical AI',
    'https://doi.org/10.1109/TMRI.2025.04821',
    'https://scholar.google.com/citations?hl=en&user=a13Ycu0AAAAJ&view_op=list_works',
    ARRAY['Computer Vision', 'Deep Learning', 'Pediatric Anemia', 'CNN']
),
(
    'Comparative Machine Learning Telemetry for Soil Moisture Profiling and Early Blight Forecasting in Ghanaian Smallholder Farms',
    'Nana Akwasi Asare, Justice Williams Asare, Emmanuel Akwah Kyei',
    'African Journal of Agricultural Computing & Remote Sensing',
    2024,
    'Agro Computing',
    'https://doi.org/10.1016/j.ajac.2024.11.02',
    'https://scholar.google.com/citations?user=o8sZU4cAAAAJ&hl=en',
    ARRAY['Precision Agriculture', 'Soil Telemetry', 'Random Forest', 'Crop Protection']
)
ON CONFLICT DO NOTHING;

INSERT INTO public.announcements (title, cohort_name, is_mentorship_open, announcement_text) VALUES
(
    'C-MAC Ghana Mentorship Programme 2026',
    'Cohort 2026',
    true,
    'Applications are currently open for the 2026 research mentorship cohort in Medical AI, Agro Telemetry, and AI Policy.'
)
ON CONFLICT DO NOTHING;

-- Seed marquee announcements with initial items
INSERT INTO public.marquee_announcements (text, link_text, link_url, is_active) VALUES
(
    '🚀 C-MAC Ghana Mentorship Programme 2026 is now open — apply today!',
    'Apply Now',
    '/mentorship.html',
    true
),
(
    '🌱 New research published: AI-driven soil moisture telemetry for Ghanaian smallholder farms.',
    'Read Paper',
    '/#research',
    true
),
(
    '🏥 Breakthrough: Deep learning screening for pediatric anemia using conjunctival imaging.',
    'Learn More',
    '/#research',
    true
),
(
    '📢 C-MAC Ghana is accepting collaboration proposals for the 2026 research cycle.',
    'Contact Us',
    '/#contact',
    true
)
ON CONFLICT DO NOTHING;

-- ==============================================================================
-- 8. STORAGE BUCKETS & POLICIES
-- ==============================================================================

-- Create buckets for Profile Pictures and Project Images
INSERT INTO storage.buckets (id, name, public) 
VALUES 
    ('avatars', 'avatars', true), 
    ('project-images', 'project-images', true) 
ON CONFLICT (id) DO NOTHING;

-- Drop existing storage policies if re-running
DROP POLICY IF EXISTS "Public Read Avatars" ON storage.objects;
DROP POLICY IF EXISTS "Auth Manage Avatars" ON storage.objects;
DROP POLICY IF EXISTS "Public Read Project Images" ON storage.objects;
DROP POLICY IF EXISTS "RBAC Manage Project Images" ON storage.objects;
DROP POLICY IF EXISTS "Auth Manage Project Images" ON storage.objects;

-- RLS Policies for avatars bucket
CREATE POLICY "Public Read Avatars" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY "Auth Manage Avatars" ON storage.objects FOR ALL USING (auth.role() = 'authenticated' AND bucket_id = 'avatars') WITH CHECK (auth.role() = 'authenticated' AND bucket_id = 'avatars');

-- RLS Policies for project-images bucket
CREATE POLICY "Public Read Project Images" ON storage.objects FOR SELECT USING (bucket_id = 'project-images');
CREATE POLICY "RBAC Manage Project Images" ON storage.objects FOR ALL USING ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager') AND bucket_id = 'project-images') WITH CHECK ((auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'manager') AND bucket_id = 'project-images');
