-- Nexus Reports - Row Level Security Policies
-- Execute este script APÓS executar o schema essencial

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performance_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.billing ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.users FOR UPDATE USING (auth.uid() = id);

-- Workspaces policies
CREATE POLICY "Users can view own workspaces" ON public.workspaces FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own workspaces" ON public.workspaces FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own workspaces" ON public.workspaces FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own workspaces" ON public.workspaces FOR DELETE USING (auth.uid() = user_id);

-- Data integrations policies
CREATE POLICY "Users can view integrations in own workspaces" ON public.data_integrations FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = data_integrations.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);
CREATE POLICY "Users can insert integrations in own workspaces" ON public.data_integrations FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = data_integrations.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);
CREATE POLICY "Users can update integrations in own workspaces" ON public.data_integrations FOR UPDATE USING (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = data_integrations.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);
CREATE POLICY "Users can delete integrations in own workspaces" ON public.data_integrations FOR DELETE USING (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = data_integrations.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);

-- Performance data policies
CREATE POLICY "Users can view performance data in own workspaces" ON public.performance_data FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = performance_data.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);
CREATE POLICY "Users can insert performance data in own workspaces" ON public.performance_data FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = performance_data.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);

-- Reports policies
CREATE POLICY "Users can view reports in own workspaces" ON public.reports FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = reports.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);
CREATE POLICY "Users can insert reports in own workspaces" ON public.reports FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = reports.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);
CREATE POLICY "Users can update reports in own workspaces" ON public.reports FOR UPDATE USING (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = reports.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);
CREATE POLICY "Users can delete reports in own workspaces" ON public.reports FOR DELETE USING (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = reports.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);

-- Notifications policies
CREATE POLICY "Users can view own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own notifications" ON public.notifications FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);

-- User settings policies
CREATE POLICY "Users can view own settings" ON public.user_settings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own settings" ON public.user_settings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own settings" ON public.user_settings FOR UPDATE USING (auth.uid() = user_id);

-- Billing policies
CREATE POLICY "Users can view billing in own workspaces" ON public.billing FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = billing.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);
CREATE POLICY "Users can insert billing in own workspaces" ON public.billing FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = billing.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
);
CREATE POLICY "Users can update billing in own workspaces" ON public.billing FOR UPDATE USING (
    EXISTS (
        SELECT 1 FROM public.workspaces 
        WHERE workspaces.id = billing.workspace_id 
        AND workspaces.user_id = auth.uid()
    )
); 