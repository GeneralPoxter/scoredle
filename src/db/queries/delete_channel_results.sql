DELETE FROM scoredle_results
WHERE guild_id = ?1
  AND channel_id = ?2;
