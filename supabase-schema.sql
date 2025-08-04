-- Enable Row Level Security
-- Note: JWT secret is automatically managed by Supabase

-- Create custom types
CREATE TYPE platform_type AS ENUM ('google_ads', 'meta_ads', 'tiktok_ads', 'linkedin_ads', 'google_analytics');
CREATE TYPE notification_type AS ENUM ('budget_alert', 'report_ready', 'integration_error');
CREATE TYPE payment_method AS ENUM ('pix', 'boleto', 'credit_card');
CREATE TYPE billing_status AS ENUM ('pending', 'paid', 'cancelled');

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Workspaces table
CREATE TABLE public.workspaces (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    budget_total DECIMAL(10,2) DEFAULT 0,
    budget_spent DECIMAL(10,2) DEFAULT 0,
    budget_alert_threshold DECIMAL(10,2) DEFAULT 300,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Data integrations table
CREATE TABLE public.data_integrations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE NOT NULL,
    platform platform_type NOT NULL,
    account_name TEXT NOT NULL,
    account_id TEXT NOT NULL,
    access_token TEXT NOT NULL,
    refresh_token TEXT NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Performance data table
CREATE TABLE public.performance_data (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE NOT NULL,
    integration_id UUID REFERENCES public.data_integrations(id) ON DELETE CASCADE NOT NULL,
    date DATE NOT NULL,
    platform TEXT NOT NULL,
    campaign_name TEXT NOT NULL,
    campaign_id TEXT NOT NULL,
    cost DECIMAL(10,2) NOT NULL DEFAULT 0,
    impressions INTEGER NOT NULL DEFAULT 0,
    clicks INTEGER NOT NULL DEFAULT 0,
    conversions INTEGER NOT NULL DEFAULT 0,
    conversion_value DECIMAL(10,2) NOT NULL DEFAULT 0,
    ctr DECIMAL(5,4) NOT NULL DEFAULT 0,
    cpc DECIMAL(10,2) NOT NULL DEFAULT 0,
    cpm DECIMAL(10,2) NOT NULL DEFAULT 0,
    conversion_rate DECIMAL(5,4) NOT NULL DEFAULT 0,
    roas DECIMAL(10,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reports table
CREATE TABLE public.reports (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    date_range JSONB NOT NULL,
    filters JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications table
CREATE TABLE public.notifications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE,
    type notification_type NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User settings table
CREATE TABLE public.user_settings (
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE PRIMARY KEY,
    email_notifications BOOLEAN DEFAULT true,
    budget_alerts BOOLEAN DEFAULT true,
    report_scheduling BOOLEAN DEFAULT true,
    theme TEXT DEFAULT 'light',
    language TEXT DEFAULT 'pt-BR',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Billing table
CREATE TABLE public.billing (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    description TEXT NOT NULL,
    status billing_status DEFAULT 'pending',
    payment_method payment_method NOT NULL,
    due_date DATE NOT NULL,
    paid_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_workspaces_user_id ON public.workspaces(user_id);
CREATE INDEX idx_data_integrations_workspace_id ON public.data_integrations(workspace_id);
CREATE INDEX idx_performance_data_workspace_id ON public.performance_data(workspace_id);
CREATE INDEX idx_performance_data_date ON public.performance_data(date);
CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_billing_workspace_id ON public.billing(workspace_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_workspaces_updated_at BEFORE UPDATE ON public.workspaces FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_data_integrations_updated_at BEFORE UPDATE ON public.data_integrations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_reports_updated_at BEFORE UPDATE ON public.reports FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_settings_updated_at BEFORE UPDATE ON public.user_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_billing_updated_at BEFORE UPDATE ON public.billing FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) Policies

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

-- Create function to handle user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, name)
    VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'name');
    
    INSERT INTO public.user_settings (user_id)
    VALUES (NEW.id);
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user creation
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user(); 