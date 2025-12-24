drop table if exists "server_uptime" cascade;
create table "server_uptime" (
	server_id uuid not null,
	uptime float,
	uptime_api float,
	cpu_usage float,
	memory_usage float,
	upload_kbps float,
	download_kbps float,
	api_status boolean,
	internet_status boolean,
	database_status boolean,
	webserver_status boolean,
	created_at timestamptz default NOW()
)