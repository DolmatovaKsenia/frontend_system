CREATE TABLE IF NOT EXISTS public."Sources"
(
    source_id SERIAL PRIMARY KEY,
    sourceName VARCHAR(250), 
    description TEXT
);

CREATE TABLE IF NOT EXISTS public."Events"
(
    event_id SERIAL PRIMARY KEY,
    source_id INTEGER NOT NULL,
    eventCategory VARCHAR(100),
    eventAction VARCHAR(100),
    eventType VARCHAR(50),
    value_ TEXT,
    properties JSONB,
    eventTimeStamp TIMESTAMP,
    triggernames VARCHAR(200),
    activeMobileFlag BOOLEAN,
    activeWebFlag BOOLEAN,
    FOREIGN KEY (source_id) REFERENCES public."Sources"(source_id)
);

CREATE TABLE IF NOT EXISTS public."Actions"
(
    action_id SERIAL PRIMARY KEY,
    action_name VARCHAR(50),
    action_description VARCHAR(500)
);


CREATE TABLE IF NOT EXISTS public."SourceActions"
(
    source_id INTEGER NOT NULL,
    action_id INTEGER NOT NULL,
    is_available BOOLEAN DEFAULT true,
    PRIMARY KEY (source_id, action_id),
    FOREIGN KEY (source_id) REFERENCES public."Sources"(source_id),
    FOREIGN KEY (action_id) REFERENCES public."Actions"(action_id)
);

CREATE TABLE IF NOT EXISTS public."Flows"
(
    flow_id SERIAL PRIMARY KEY,
    flow_name VARCHAR(100),
    source_id INTEGER NOT NULL,
    description TEXT,
    FOREIGN KEY (source_id) REFERENCES public."Sources"(source_id)
);

CREATE TABLE IF NOT EXISTS public."FlowEvents"
(
    flow_id INTEGER NOT NULL,
    event_id INTEGER NOT NULL,
    PRIMARY KEY (flow_id, event_id),
    FOREIGN KEY (flow_id) REFERENCES public."Flows"(flow_id),
    FOREIGN KEY (event_id) REFERENCES public."Events"(event_id)
);


CREATE TABLE IF NOT EXISTS public."Shablons"
(
    shablon_id SERIAL PRIMARY KEY,
    shablon_name VARCHAR(100) NOT NULL,
    source_id INTEGER NOT NULL,
    shablon_structure JSONB,
    description TEXT,
    FOREIGN KEY (source_id) REFERENCES public."Sources"(source_id)
);


CREATE TABLE IF NOT EXISTS public."ShablonActions"
(
    shablon_id INTEGER NOT NULL,
    action_id INTEGER NOT NULL,
    PRIMARY KEY (shablon_id, action_id),
    FOREIGN KEY (shablon_id) REFERENCES public."Shablons"(shablon_id),
    FOREIGN KEY (action_id) REFERENCES public."Actions"(action_id)
);