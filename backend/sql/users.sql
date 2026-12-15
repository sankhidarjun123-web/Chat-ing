CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    phone VARCHAR(10) NOT NULL UNIQUE
        CHECK (phone ~ '^[0-9]{10}$'),

    country_code CHAR(5) NOT NULL,

    display_name TEXT,
    dob DATE,
    description TEXT,

    verified BOOLEAN, 
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);