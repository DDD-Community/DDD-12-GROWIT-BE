ALTER TABLE todos ADD COLUMN IF NOT EXISTS category VARCHAR(16);

-- A previous production migration stored the four categories with different names.
-- Normalize those rows before Hibernate tries to map them to ToDoCategory.
UPDATE todos
SET category = CASE category
    WHEN 'URGENT' THEN 'NOW'
    WHEN 'CONSISTENT' THEN 'STEADY'
    WHEN 'DEFERABLE' THEN 'SKIP'
    WHEN 'DELETABLE' THEN 'DELETE'
    ELSE category
END
WHERE category IN ('URGENT', 'CONSISTENT', 'DEFERABLE', 'DELETABLE');

-- Version 33 already backfills the categories before it drops is_important.
-- Older databases still need that backfill when they run this repeatable migration.
DO $$
BEGIN
    IF EXISTS (
        SELECT 1
        FROM pg_attribute
        WHERE attrelid = 'todos'::regclass
          AND attname = 'is_important'
          AND NOT attisdropped
    ) THEN
        UPDATE todos
        SET category = CASE WHEN is_important THEN 'NOW' ELSE 'STEADY' END
        WHERE category IS NULL;
    END IF;
END $$;

ALTER TABLE todos ALTER COLUMN category SET NOT NULL;
