// Combines this device's practice log with the cloud copy, so an older cloud copy cannot erase new sets.
export function mergeLogs(local, remote, clearedAt = 0, max = 100) {
  const byId = new Map();
  for (const e of [...(remote || []), ...(local || [])]) if (e && e.id > clearedAt) byId.set(e.id, e);
  return [...byId.values()].sort((a, b) => b.id - a.id).slice(0, max);
}
