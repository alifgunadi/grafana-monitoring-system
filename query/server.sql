drop table if exists "server" cascade;
create table "server" (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	name varchar(100) unique not null,
	site varchar(100),
	flow_meter varchar(50),
	teamviewer_id varchar(255),
	created_by uuid,
	created_at timestamptz default NOW(),
	updated_by uuid,
	updated_at timestamptz
)