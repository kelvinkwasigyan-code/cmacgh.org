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

-- 4. ANNOUNCEMENTS & MENTORSHIP TABLE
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

-- ==============================================================================
-- 5. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.work_in_action ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public Read WorkInAction" ON public.work_in_action FOR SELECT USING (true);
CREATE POLICY "Public All WorkInAction" ON public.work_in_action FOR ALL USING (true) WITH CHECK (true);
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running
DROP POLICY IF EXISTS "Public Read Publications" ON public.publications;
DROP POLICY IF EXISTS "Public Read Projects" ON public.research_projects;
DROP POLICY IF EXISTS "Public Read Announcements" ON public.announcements;
DROP POLICY IF EXISTS "Public All Publications" ON public.publications;
DROP POLICY IF EXISTS "Public All Projects" ON public.research_projects;
DROP POLICY IF EXISTS "Public All Announcements" ON public.announcements;

-- Allow Public Read & Full Access
CREATE POLICY "Public Read Publications" ON public.publications FOR SELECT USING (true);
CREATE POLICY "Public Read Projects" ON public.research_projects FOR SELECT USING (true);
CREATE POLICY "Public Read Announcements" ON public.announcements FOR SELECT USING (true);

CREATE POLICY "Public All Publications" ON public.publications FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public All Projects" ON public.research_projects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public All Announcements" ON public.announcements FOR ALL USING (true) WITH CHECK (true);

-- ==============================================================================
-- 6. INITIAL SEED DATA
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
