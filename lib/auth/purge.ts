/**
 * The purge of what expired.
 *
 * The pending attempts that nobody confirmed and the windows of the counters that
 * are old are deleted by a scheduled route, so that nothing waits forever and so
 * that the email of a registration that was never confirmed is not reserved.
 *
 * The purge is idempotent: running it twice in the same day deletes nothing the
 * second time and answers the same shape (T090).
 */

/** The two operations of the purge, over the tables of the platform. */
export interface PurgeStore {
  /** Deletes the pending attempts that expired and answers how many it deleted. */
  deleteExpiredAttempts(now: Date): Promise<number>;
  /** Deletes the windows of the counters that are old and answers how many it deleted. */
  deleteOldCounters(now: Date): Promise<number>;
}

/** What the purge deleted. */
export interface PurgeResult {
  /** The pending attempts that were deleted. */
  attempts: number;
  /** The windows of the counters that were deleted. */
  counters: number;
}

/**
 * The purge. It never fails half way: the two deletions are independent and the
 * answer says what each of them deleted.
 */
export async function purgeExpired(now: Date, store: PurgeStore): Promise<PurgeResult> {
  const attempts = await store.deleteExpiredAttempts(now);
  const counters = await store.deleteOldCounters(now);

  return { attempts, counters };
}
