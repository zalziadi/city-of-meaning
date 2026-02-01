/**
 * Player domain model
 * Represents a player account in the City of Meaning system
 */

import { Language, MetaGroupId } from './enums.js';

/**
 * Player cooldown tracking
 * Enforces rate limits to prevent over-engagement
 */
export interface PlayerCooldowns {
  /** Timestamp of last completed 60-second scan (ISO-8601) */
  lastScanAt: string | null;

  /** Timestamp of last completed confrontation (ISO-8601) */
  lastConfrontationAt: string | null;

  /** Number of confrontations completed today (max 3) */
  confrontationsToday: number;

  /** Date for the confrontations_today counter (YYYY-MM-DD) */
  confrontationsTodayDate: string | null;
}

/**
 * Player consent tracking for GDPR compliance
 */
export interface PlayerConsent {
  /** When player first provided consent (ISO-8601) */
  initialConsentAt: string;

  /** Most recent consent acknowledgment (ISO-8601) */
  lastConsentAt?: string;

  /** Version of consent document accepted */
  consentVersion: string;
}

/**
 * Player statistics
 * Pure exposure counts without gamification elements
 */
export interface PlayerStats {
  /** Total number of 60-second scans completed */
  totalScans: number;

  /** Total number of group confrontations completed */
  totalConfrontations: number;

  /** Total exposures (scans + confrontations) */
  totalExposures: number;
}

/**
 * A Player in the City of Meaning system
 *
 * Players are anonymized and identified only by a hash.
 * No personal identifying information is stored.
 */
export interface Player {
  /** Unique anonymized player identifier (SHA-256 hash) */
  readonly playerId: string;

  /** Account creation timestamp (ISO-8601) */
  readonly createdAt: string;

  /** Last activity timestamp (ISO-8601) */
  lastActivityAt: string;

  /** Player's preferred language */
  language: Language;

  /** Player's region code (for data residency) */
  region?: string;

  /** Currently assigned Meta Group based on scan history */
  currentMetaGroup: MetaGroupId | null;

  /** When current Meta Group was assigned (ISO-8601) */
  metaGroupAssignedAt?: string;

  /** Cooldown tracking */
  cooldowns: PlayerCooldowns;

  /** Consent tracking */
  consent: PlayerConsent;

  /** Player statistics */
  stats: PlayerStats;

  /** If set, account is pending deletion (ISO-8601) */
  deletionRequestedAt?: string;
}

/**
 * Create a new player with default values
 */
export function createPlayer(props: {
  playerId: string;
  language: Language;
  consentVersion: string;
  region?: string;
}): Player {
  const now = new Date().toISOString();

  const player: Player = {
    playerId: props.playerId,
    createdAt: now,
    lastActivityAt: now,
    language: props.language,
    currentMetaGroup: null,
    cooldowns: {
      lastScanAt: null,
      lastConfrontationAt: null,
      confrontationsToday: 0,
      confrontationsTodayDate: null,
    },
    consent: {
      initialConsentAt: now,
      consentVersion: props.consentVersion,
    },
    stats: {
      totalScans: 0,
      totalConfrontations: 0,
      totalExposures: 0,
    },
  };

  if (props.region !== undefined) {
    player.region = props.region;
  }

  return player;
}

/** Scan cooldown duration in milliseconds (24 hours) */
export const SCAN_COOLDOWN_MS = 24 * 60 * 60 * 1000;

/** Confrontation cooldown duration in milliseconds (4 hours) */
export const CONFRONTATION_COOLDOWN_MS = 4 * 60 * 60 * 1000;

/** Maximum confrontations per day */
export const MAX_CONFRONTATIONS_PER_DAY = 3;

/**
 * Check if player can perform a scan
 */
export function canPerformScan(player: Player, now: Date = new Date()): boolean {
  if (player.deletionRequestedAt) {
    return false;
  }

  if (!player.cooldowns.lastScanAt) {
    return true;
  }

  const lastScan = new Date(player.cooldowns.lastScanAt);
  const cooldownEnd = new Date(lastScan.getTime() + SCAN_COOLDOWN_MS);

  return now >= cooldownEnd;
}

/**
 * Get remaining scan cooldown in milliseconds (0 if ready)
 */
export function getScanCooldownRemaining(player: Player, now: Date = new Date()): number {
  if (!player.cooldowns.lastScanAt) {
    return 0;
  }

  const lastScan = new Date(player.cooldowns.lastScanAt);
  const cooldownEnd = new Date(lastScan.getTime() + SCAN_COOLDOWN_MS);
  const remaining = cooldownEnd.getTime() - now.getTime();

  return Math.max(0, remaining);
}

/**
 * Check if player can participate in a confrontation
 */
export function canPerformConfrontation(player: Player, now: Date = new Date()): boolean {
  if (player.deletionRequestedAt) {
    return false;
  }

  // Must have a meta group assigned
  if (!player.currentMetaGroup) {
    return false;
  }

  const todayDate = now.toISOString().slice(0, 10);

  // Check daily limit
  if (player.cooldowns.confrontationsTodayDate === todayDate) {
    if (player.cooldowns.confrontationsToday >= MAX_CONFRONTATIONS_PER_DAY) {
      return false;
    }
  }

  // Check cooldown
  if (player.cooldowns.lastConfrontationAt) {
    const lastConfrontation = new Date(player.cooldowns.lastConfrontationAt);
    const cooldownEnd = new Date(lastConfrontation.getTime() + CONFRONTATION_COOLDOWN_MS);

    if (now < cooldownEnd) {
      return false;
    }
  }

  return true;
}

/**
 * Get remaining confrontation cooldown in milliseconds (0 if ready)
 */
export function getConfrontationCooldownRemaining(player: Player, now: Date = new Date()): number {
  if (!player.cooldowns.lastConfrontationAt) {
    return 0;
  }

  const lastConfrontation = new Date(player.cooldowns.lastConfrontationAt);
  const cooldownEnd = new Date(lastConfrontation.getTime() + CONFRONTATION_COOLDOWN_MS);
  const remaining = cooldownEnd.getTime() - now.getTime();

  return Math.max(0, remaining);
}

/**
 * Get remaining confrontations allowed today
 */
export function getConfrontationsRemainingToday(player: Player, now: Date = new Date()): number {
  const todayDate = now.toISOString().slice(0, 10);

  if (player.cooldowns.confrontationsTodayDate !== todayDate) {
    return MAX_CONFRONTATIONS_PER_DAY;
  }

  return Math.max(0, MAX_CONFRONTATIONS_PER_DAY - player.cooldowns.confrontationsToday);
}

/**
 * Update player after completing a scan
 */
export function recordScanCompletion(
  player: Player,
  metaGroup: MetaGroupId,
  now: Date = new Date()
): Player {
  const timestamp = now.toISOString();

  return {
    ...player,
    lastActivityAt: timestamp,
    currentMetaGroup: metaGroup,
    metaGroupAssignedAt: timestamp,
    cooldowns: {
      ...player.cooldowns,
      lastScanAt: timestamp,
    },
    stats: {
      totalScans: player.stats.totalScans + 1,
      totalConfrontations: player.stats.totalConfrontations,
      totalExposures: player.stats.totalExposures + 1,
    },
  };
}

/**
 * Update player after completing a confrontation
 */
export function recordConfrontationCompletion(
  player: Player,
  now: Date = new Date()
): Player {
  const timestamp = now.toISOString();
  const todayDate = timestamp.slice(0, 10);

  const isNewDay = player.cooldowns.confrontationsTodayDate !== todayDate;

  return {
    ...player,
    lastActivityAt: timestamp,
    cooldowns: {
      ...player.cooldowns,
      lastConfrontationAt: timestamp,
      confrontationsToday: isNewDay ? 1 : player.cooldowns.confrontationsToday + 1,
      confrontationsTodayDate: todayDate,
    },
    stats: {
      totalScans: player.stats.totalScans,
      totalConfrontations: player.stats.totalConfrontations + 1,
      totalExposures: player.stats.totalExposures + 1,
    },
  };
}

/**
 * Request account deletion (marks for deletion, actual deletion is async)
 */
export function requestDeletion(player: Player, now: Date = new Date()): Player {
  return {
    ...player,
    deletionRequestedAt: now.toISOString(),
  };
}

/**
 * Check if account is pending deletion
 */
export function isPendingDeletion(player: Player): boolean {
  return player.deletionRequestedAt !== undefined;
}

/**
 * Validate player ID format (SHA-256 hash)
 */
export function isValidPlayerId(playerId: string): boolean {
  return /^[a-f0-9]{64}$/.test(playerId);
}
