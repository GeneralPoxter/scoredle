DELETE FROM scoredle_sync_state
WHERE guild_id = ?1
  AND channel_id = ?2;
