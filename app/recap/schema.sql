CREATE TABLE IF NOT EXISTS recap_storage (
    entry_key TEXT NOT NULL,
    field TEXT NOT NULL,
    value JSONB NOT NULL,
    expires_at TIMESTAMPTZ,
    PRIMARY KEY (entry_key, field)
);

CREATE INDEX IF NOT EXISTS recap_storage_expiration_idx ON recap_storage (expires_at)
    WHERE expires_at IS NOT NULL;
