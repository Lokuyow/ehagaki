/*
 * The profile (kind 0) of an account, from relays that collect profiles. The
 * page shows this file from the import on as its sample code, so what the
 * sample does is what the demo does.
 */
import { SimplePool } from "nostr-tools/pool";

const relays = [
  "wss://directory.yabu.me/",
  "wss://purplepag.es/",
  "wss://indexer.coracle.social/",
  "wss://user.kindpag.es/",
  "wss://profiles.nostr1.com/",
];
const pool = new SimplePool();

export async function getProfile(pubkey: string) {
  const filter = { kinds: [0], authors: [pubkey] };
  const event = await pool.get(relays, filter, { maxWait: 3000 });
  const profile = event && JSON.parse(event.content);
  return profile && { ...profile, name: profile.display_name?.trim() || profile.name };
}
