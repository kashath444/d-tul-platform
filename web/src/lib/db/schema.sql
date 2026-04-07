-- D-TUL Production Postgres Schema (Hero Phase — Simplified Identity)

-- 1. Leads Table (Identified Entities)
CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY, -- Email
    organization TEXT,
    first_seen TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_active TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Scans Table (Assessment Results — JSONB Optimized)
CREATE TABLE IF NOT EXISTS scans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    url TEXT NOT NULL,
    score INTEGER NOT NULL,
    exposure NUMERIC NOT NULL,
    instrument TEXT NOT NULL,
    uid TEXT REFERENCES leads(id),
    data JSONB NOT NULL, -- The "JS Mapping" result
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Interactions Table (Behavioral Signals)
CREATE TABLE IF NOT EXISTS interactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sid TEXT NOT NULL,
    ev TEXT NOT NULL,
    ts BIGINT NOT NULL,
    url TEXT NOT NULL,
    el TEXT,
    meta JSONB, -- Deep behavioral pulse
    uid TEXT REFERENCES leads(id),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. NextAuth v5 Adapter Tables (Auth Lock Protocol)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT,
    email TEXT UNIQUE,
    email_verified TIMESTAMP WITH TIME ZONE,
    image TEXT
);

CREATE TABLE IF NOT EXISTS accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    provider TEXT NOT NULL,
    provider_account_id TEXT NOT NULL,
    refresh_token TEXT,
    access_token TEXT,
    expires_at BIGINT,
    token_type TEXT,
    scope TEXT,
    id_token TEXT,
    session_state TEXT,
    UNIQUE (provider, provider_account_id)
);

CREATE TABLE IF NOT EXISTS sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires TIMESTAMP WITH TIME ZONE NOT NULL,
    session_token TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS verification_token (
    identifier TEXT NOT NULL,
    token TEXT NOT NULL,
    expires TIMESTAMP WITH TIME ZONE NOT NULL,
    PRIMARY KEY (identifier, token)
);

-- Update Scans to reference Auth User if available
-- (Wait: We keep leads as the primary identified entity for lead-gen, but link User for Auth Lock)
ALTER TABLE scans ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES users(id);
ALTER TABLE interactions ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES users(id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_scans_user_id ON scans(user_id);
CREATE INDEX IF NOT EXISTS idx_interactions_user_id ON interactions(user_id);

