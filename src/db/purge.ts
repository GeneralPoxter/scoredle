import deleteChannelResultsSql from './queries/delete_channel_results.sql';
import deleteChannelSyncStateSql from './queries/delete_channel_sync_state.sql';

export async function purgeChannelData(
    db: D1Database,
    guildId: string,
    channelId: string,
): Promise<void> {
    await db.batch([
        db.prepare(deleteChannelResultsSql).bind(guildId, channelId),
        db.prepare(deleteChannelSyncStateSql).bind(guildId, channelId),
    ]);
}
