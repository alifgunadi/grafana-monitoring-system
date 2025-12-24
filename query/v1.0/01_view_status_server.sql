drop view if exists view_status_server;
create view view_status_server as
select 
    s.*,
    su.uptime_api as last_uptime_api,
    su.api_status as last_api_status,
    su.internet_status as last_internet_status,
    su.database_status as last_database_status,
    su.webserver_status as last_webserver_status,
    su.uptime as last_uptime,
    su.created_at as last_uptime_updated_at,
    now() as current_time,
    case
    	when su.created_at > now() - interval '20 seconds' then 'online'
        else 'offline'
    end as status
from server s
left join (
    select 
        server_id, 
        uptime, 
        uptime_api, 
        api_status,
        internet_status,
        database_status,
        webserver_status,
        created_at,
        row_number() over(partition by server_id order by created_at desc) as rn
    from server_uptime
) su on su.server_id = s.id and su.rn = 1;