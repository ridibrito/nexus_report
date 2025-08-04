-- Nexus Reports - Row Level Security Policies (Safe Version)
-- Execute este script APÓS executar o schema essencial
-- Este script verifica se as políticas já existem antes de criá-las

-- Enable RLS on all tables (safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE tablename = 'users' AND schemaname = 'public') THEN
        RAISE NOTICE 'Table users does not exist yet';
    ELSE
        ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE tablename = 'workspaces' AND schemaname = 'public') THEN
        RAISE NOTICE 'Table workspaces does not exist yet';
    ELSE
        ALTER TABLE public.workspaces ENABLE ROW LEVEL SECURITY;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE tablename = 'data_integrations' AND schemaname = 'public') THEN
        RAISE NOTICE 'Table data_integrations does not exist yet';
    ELSE
        ALTER TABLE public.data_integrations ENABLE ROW LEVEL SECURITY;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE tablename = 'performance_data' AND schemaname = 'public') THEN
        RAISE NOTICE 'Table performance_data does not exist yet';
    ELSE
        ALTER TABLE public.performance_data ENABLE ROW LEVEL SECURITY;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE tablename = 'reports' AND schemaname = 'public') THEN
        RAISE NOTICE 'Table reports does not exist yet';
    ELSE
        ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE tablename = 'notifications' AND schemaname = 'public') THEN
        RAISE NOTICE 'Table notifications does not exist yet';
    ELSE
        ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE tablename = 'user_settings' AND schemaname = 'public') THEN
        RAISE NOTICE 'Table user_settings does not exist yet';
    ELSE
        ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_tables WHERE tablename = 'billing' AND schemaname = 'public') THEN
        RAISE NOTICE 'Table billing does not exist yet';
    ELSE
        ALTER TABLE public.billing ENABLE ROW LEVEL SECURITY;
    END IF;
END $$;

-- Users policies (safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can view own profile') THEN
        CREATE POLICY "Users can view own profile" ON public.users FOR SELECT USING (auth.uid() = id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can update own profile') THEN
        CREATE POLICY "Users can update own profile" ON public.users FOR UPDATE USING (auth.uid() = id);
    END IF;
END $$;

-- Workspaces policies (safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'workspaces' AND policyname = 'Users can view own workspaces') THEN
        CREATE POLICY "Users can view own workspaces" ON public.workspaces FOR SELECT USING (auth.uid() = user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'workspaces' AND policyname = 'Users can insert own workspaces') THEN
        CREATE POLICY "Users can insert own workspaces" ON public.workspaces FOR INSERT WITH CHECK (auth.uid() = user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'workspaces' AND policyname = 'Users can update own workspaces') THEN
        CREATE POLICY "Users can update own workspaces" ON public.workspaces FOR UPDATE USING (auth.uid() = user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'workspaces' AND policyname = 'Users can delete own workspaces') THEN
        CREATE POLICY "Users can delete own workspaces" ON public.workspaces FOR DELETE USING (auth.uid() = user_id);
    END IF;
END $$;

-- Data integrations policies (safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'data_integrations' AND policyname = 'Users can view integrations in own workspaces') THEN
        CREATE POLICY "Users can view integrations in own workspaces" ON public.data_integrations FOR SELECT USING (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = data_integrations.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'data_integrations' AND policyname = 'Users can insert integrations in own workspaces') THEN
        CREATE POLICY "Users can insert integrations in own workspaces" ON public.data_integrations FOR INSERT WITH CHECK (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = data_integrations.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'data_integrations' AND policyname = 'Users can update integrations in own workspaces') THEN
        CREATE POLICY "Users can update integrations in own workspaces" ON public.data_integrations FOR UPDATE USING (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = data_integrations.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'data_integrations' AND policyname = 'Users can delete integrations in own workspaces') THEN
        CREATE POLICY "Users can delete integrations in own workspaces" ON public.data_integrations FOR DELETE USING (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = data_integrations.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
END $$;

-- Performance data policies (safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'performance_data' AND policyname = 'Users can view performance data in own workspaces') THEN
        CREATE POLICY "Users can view performance data in own workspaces" ON public.performance_data FOR SELECT USING (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = performance_data.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'performance_data' AND policyname = 'Users can insert performance data in own workspaces') THEN
        CREATE POLICY "Users can insert performance data in own workspaces" ON public.performance_data FOR INSERT WITH CHECK (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = performance_data.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
END $$;

-- Reports policies (safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'reports' AND policyname = 'Users can view reports in own workspaces') THEN
        CREATE POLICY "Users can view reports in own workspaces" ON public.reports FOR SELECT USING (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = reports.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'reports' AND policyname = 'Users can insert reports in own workspaces') THEN
        CREATE POLICY "Users can insert reports in own workspaces" ON public.reports FOR INSERT WITH CHECK (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = reports.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'reports' AND policyname = 'Users can update reports in own workspaces') THEN
        CREATE POLICY "Users can update reports in own workspaces" ON public.reports FOR UPDATE USING (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = reports.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'reports' AND policyname = 'Users can delete reports in own workspaces') THEN
        CREATE POLICY "Users can delete reports in own workspaces" ON public.reports FOR DELETE USING (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = reports.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
END $$;

-- Notifications policies (safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'notifications' AND policyname = 'Users can view own notifications') THEN
        CREATE POLICY "Users can view own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'notifications' AND policyname = 'Users can insert own notifications') THEN
        CREATE POLICY "Users can insert own notifications" ON public.notifications FOR INSERT WITH CHECK (auth.uid() = user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'notifications' AND policyname = 'Users can update own notifications') THEN
        CREATE POLICY "Users can update own notifications" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);
    END IF;
END $$;

-- User settings policies (safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_settings' AND policyname = 'Users can view own settings') THEN
        CREATE POLICY "Users can view own settings" ON public.user_settings FOR SELECT USING (auth.uid() = user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_settings' AND policyname = 'Users can insert own settings') THEN
        CREATE POLICY "Users can insert own settings" ON public.user_settings FOR INSERT WITH CHECK (auth.uid() = user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_settings' AND policyname = 'Users can update own settings') THEN
        CREATE POLICY "Users can update own settings" ON public.user_settings FOR UPDATE USING (auth.uid() = user_id);
    END IF;
END $$;

-- Billing policies (safe)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'billing' AND policyname = 'Users can view billing in own workspaces') THEN
        CREATE POLICY "Users can view billing in own workspaces" ON public.billing FOR SELECT USING (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = billing.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'billing' AND policyname = 'Users can insert billing in own workspaces') THEN
        CREATE POLICY "Users can insert billing in own workspaces" ON public.billing FOR INSERT WITH CHECK (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = billing.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'billing' AND policyname = 'Users can update billing in own workspaces') THEN
        CREATE POLICY "Users can update billing in own workspaces" ON public.billing FOR UPDATE USING (
            EXISTS (
                SELECT 1 FROM public.workspaces 
                WHERE workspaces.id = billing.workspace_id 
                AND workspaces.user_id = auth.uid()
            )
        );
    END IF;
END $$; 