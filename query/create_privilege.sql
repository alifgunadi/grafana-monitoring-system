drop table if exists privilege;
create table privilege (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	name varchar(50) unique not null,
	created_by uuid,
	created_at timestamptz default NOW(),
	update_by uuid,
	updated_at timestamptz
)