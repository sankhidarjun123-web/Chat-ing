CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    phone VARCHAR(10) NOT NULL UNIQUE
        CHECK (phone ~ '^[0-9]{10}$'),

    country_code CHAR(5) NOT NULL,

    display_name TEXT,
    dob DATE,
    description TEXT,

    profile_image_url TEXT,

    last_seen_at TIMESTAMPTZ,

    verified BOOLEAN DEFAULT FALSE, 
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

--Trigger for every new update on a row
--auto updates the row's updated at value
CREATE OR REPLACE FUNCTION auto_update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
NEW.updated_at = NOW();
RETURN NEW;
END;
$$ LANGUAGE plpgsql;


CREATE TRIGGER users_updated_at
BEFORE UPDATE ON public.users
FOR EACH ROW
EXECUTE FUNCTION auto_update_updated_at();