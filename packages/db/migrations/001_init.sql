-- Feature, Tier, Subscription, and UsageEvent tables per PRD section 5.

CREATE TYPE billing_method AS ENUM ('flat', 'metered', 'tiered', 'credits', 'one_time');
CREATE TYPE recurrence_type AS ENUM ('recurring', 'one_time');
CREATE TYPE feature_status AS ENUM ('draft', 'live', 'archived');
CREATE TYPE billing_period AS ENUM ('monthly', 'annual');
CREATE TYPE subscription_status AS ENUM ('trial', 'active', 'cancelled', 'paused', 'expired');

CREATE TABLE features (
    feature_id TEXT PRIMARY KEY,
    feature_flag_key TEXT NOT NULL,
    display_name TEXT NOT NULL,
    description TEXT,
    billing_unit TEXT NOT NULL,
    billing_method billing_method NOT NULL,
    recurrence recurrence_type NOT NULL,
    trial_days INTEGER NOT NULL DEFAULT 0,
    config_version INTEGER NOT NULL DEFAULT 0,
    status feature_status NOT NULL DEFAULT 'draft',
    embed_token TEXT,
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE tiers (
    tier_id TEXT PRIMARY KEY,
    feature_id TEXT NOT NULL REFERENCES features(feature_id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    base_price NUMERIC(12, 2) NOT NULL,
    billing_period billing_period NOT NULL,
    included_units INTEGER,
    overage_price_per_unit NUMERIC(12, 2),
    hard_cap BOOLEAN NOT NULL DEFAULT false,
    recommended BOOLEAN NOT NULL DEFAULT false,
    display_order INTEGER NOT NULL DEFAULT 0,
    razorpay_plan_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_tiers_feature_id ON tiers(feature_id);

CREATE TABLE subscriptions (
    subscription_id TEXT PRIMARY KEY,
    feature_id TEXT NOT NULL REFERENCES features(feature_id) ON DELETE CASCADE,
    tier_id TEXT NOT NULL REFERENCES tiers(tier_id),
    org_id TEXT NOT NULL,
    razorpay_subscription_id TEXT,
    status subscription_status NOT NULL DEFAULT 'trial',
    current_period_start TIMESTAMPTZ NOT NULL,
    current_period_end TIMESTAMPTZ NOT NULL,
    cancel_at_period_end BOOLEAN NOT NULL DEFAULT false,
    trial_ends_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_subscriptions_feature_org ON subscriptions(feature_id, org_id);

CREATE TABLE usage_events (
    event_id TEXT PRIMARY KEY,
    feature_id TEXT NOT NULL REFERENCES features(feature_id) ON DELETE CASCADE,
    org_id TEXT NOT NULL,
    quantity NUMERIC(18, 4) NOT NULL,
    idempotency_key TEXT NOT NULL,
    reported_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    period_bucket TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (feature_id, org_id, idempotency_key)
);

CREATE INDEX idx_usage_events_feature_org_period ON usage_events(feature_id, org_id, period_bucket);
