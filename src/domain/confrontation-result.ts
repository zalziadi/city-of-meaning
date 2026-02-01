/**
 * Confrontation Result domain model
 * Represents the result of a 64-second group confrontation
 */

import { MetaGroupId, Choice, ConfrontationState, GroupIndex } from './enums.js';

/**
 * Vote distribution at a point in time
 */
export interface VoteDistribution {
  /** Votes for option A */
  A: number;
  /** Votes for option B */
  B: number;
  /** Abstained/undecided votes */
  abstain?: number;
}

/**
 * Snapshot of vote distribution at a specific time
 */
export interface VoteHistoryEntry {
  /** Milliseconds since confrontation start */
  timestampMs: number;
  /** Vote distribution at this moment */
  distribution: VoteDistribution;
}

/**
 * Metrics for group behavior during confrontation
 */
export interface GroupMetrics {
  /** Average vote changes per member */
  oscillation: number;

  /** Normalized time to reach majority (0 = instant, 1 = full time) */
  convergenceSpeed: number;

  /** Proportion of members who didn't vote with majority */
  holdoutRatio: number;

  /** Total number of vote changes across all members */
  totalVoteChanges: number;
}

/**
 * A group's complete confrontation record
 */
export interface ConfrontationGroup {
  /** Meta Group identity */
  metaGroup: MetaGroupId;

  /** Player IDs in this group (3-7 members) */
  members: readonly string[];

  /** Snapshot of vote distribution over time */
  voteHistory: readonly VoteHistoryEntry[];

  /** Group's locked position (majority) */
  finalPosition: Choice;

  /** Final vote distribution at lock */
  finalDistribution: VoteDistribution;

  /** Collective awareness state */
  state: ConfrontationState;

  /** Group behavior metrics */
  metrics: GroupMetrics;
}

/**
 * Individual player record within a confrontation
 */
export interface ConfrontationPlayerRecord {
  /** Player identifier */
  playerId: string;

  /** Which group (0 or 1) player was in */
  groupIndex: GroupIndex;

  /** Player's final individual vote (null if abstained) */
  finalVote: Choice | null;

  /** How many times player changed their vote */
  voteChangeCount: number;

  /** Whether player's final vote matched group position */
  alignedWithMajority: boolean;
}

/**
 * Complete confrontation result record
 */
export interface ConfrontationResult {
  /** Unique confrontation identifier (UUID) */
  readonly confrontationId: string;

  /** When confrontation completed (ISO-8601) */
  readonly timestamp: string;

  /** Actual duration in milliseconds (~64000) */
  readonly durationMs: number;

  /** Reference to dilemma scenario used */
  readonly dilemmaId: string;

  /** The two groups in confrontation */
  readonly groups: readonly [ConfrontationGroup, ConfrontationGroup];

  /** Individual player records (for pattern analysis) */
  readonly playerRecords: readonly ConfrontationPlayerRecord[];
}

/** Expected confrontation duration in milliseconds */
export const CONFRONTATION_DURATION_MS = 64_000;

/** Minimum group size */
export const MIN_GROUP_SIZE = 3;

/** Maximum group size */
export const MAX_GROUP_SIZE = 7;

/** Time when votes are locked (milliseconds from start) */
export const VOTE_LOCK_TIME_MS = 40_000;

/**
 * Confrontation phase durations (in milliseconds)
 */
export const CONFRONTATION_PHASES = {
  /** Entry phase - groups see each other */
  entry: 4_000,
  /** Reveal phase - dilemma shown */
  reveal: 4_000,
  /** Deliberation phase - voting and changing votes */
  deliberation: 32_000,
  /** Lock phase - majority locks in */
  lock: 8_000,
  /** Result reveal phase */
  resultReveal: 8_000,
  /** State reveal phase */
  stateReveal: 8_000,
} as const;

/**
 * Calculate group metrics from vote history and member behavior
 */
export function calculateGroupMetrics(
  voteHistory: readonly VoteHistoryEntry[],
  memberVoteChanges: number[],
  finalDistribution: VoteDistribution,
  totalMembers: number
): GroupMetrics {
  // Calculate oscillation (average vote changes per member)
  const totalVoteChanges = memberVoteChanges.reduce((sum, c) => sum + c, 0);
  const oscillation = totalMembers > 0 ? totalVoteChanges / totalMembers : 0;

  // Calculate convergence speed
  // Find when majority was first achieved
  const majorityThreshold = Math.ceil(totalMembers / 2);
  let convergenceTime = VOTE_LOCK_TIME_MS; // Default to full time

  for (const entry of voteHistory) {
    if (entry.distribution.A >= majorityThreshold || entry.distribution.B >= majorityThreshold) {
      convergenceTime = entry.timestampMs;
      break;
    }
  }
  const convergenceSpeed = convergenceTime / VOTE_LOCK_TIME_MS;

  // Calculate holdout ratio
  const majorityVotes = Math.max(finalDistribution.A, finalDistribution.B);
  const minorityVotes = totalMembers - majorityVotes;
  const holdoutRatio = totalMembers > 0 ? minorityVotes / totalMembers : 0;

  return {
    oscillation,
    convergenceSpeed,
    holdoutRatio,
    totalVoteChanges,
  };
}

/**
 * Determine confrontation state based on group metrics
 *
 * TRIGGERED: High oscillation, fast convergence, low holdout
 *   - Reactive pattern, quick group pressure conformity
 *
 * RESISTANT: Low oscillation, slow convergence, high holdout
 *   - Defended pattern, resistance to group influence
 *
 * INTEGRATED: Moderate oscillation, moderate convergence
 *   - Balanced pattern, genuine deliberation
 *
 * AWARE: Low oscillation, slow convergence, low holdout
 *   - Clear pattern, individual clarity with group alignment
 */
export function determineConfrontationState(metrics: GroupMetrics): ConfrontationState {
  const { oscillation, convergenceSpeed, holdoutRatio } = metrics;

  // TRIGGERED: Reactive pattern
  // High oscillation (> 2 changes per member), fast convergence (< 0.3), low holdout (< 0.2)
  if (oscillation > 2 && convergenceSpeed < 0.3 && holdoutRatio < 0.2) {
    return ConfrontationState.TRIGGERED;
  }

  // RESISTANT: Defended pattern
  // Low oscillation (< 1), slow convergence (> 0.7), high holdout (> 0.4)
  if (oscillation < 1 && convergenceSpeed > 0.7 && holdoutRatio > 0.4) {
    return ConfrontationState.RESISTANT;
  }

  // AWARE: Clear pattern
  // Low oscillation (< 1), slow convergence (> 0.5), low holdout (< 0.2)
  if (oscillation < 1 && convergenceSpeed > 0.5 && holdoutRatio < 0.2) {
    return ConfrontationState.AWARE;
  }

  // INTEGRATED: Everything else - balanced deliberation
  return ConfrontationState.INTEGRATED;
}

/**
 * Create a confrontation group record
 */
export function createConfrontationGroup(props: {
  metaGroup: MetaGroupId;
  members: string[];
  voteHistory: VoteHistoryEntry[];
  memberVoteChanges: number[];
}): ConfrontationGroup {
  if (props.members.length < MIN_GROUP_SIZE || props.members.length > MAX_GROUP_SIZE) {
    throw new Error(`Group size must be between ${MIN_GROUP_SIZE} and ${MAX_GROUP_SIZE}`);
  }

  if (props.voteHistory.length === 0) {
    throw new Error('Vote history cannot be empty');
  }

  // Get final distribution from last vote history entry
  const finalEntry = props.voteHistory[props.voteHistory.length - 1];
  const finalDistribution: VoteDistribution = {
    A: finalEntry.distribution.A,
    B: finalEntry.distribution.B,
  };

  // Determine final position (majority wins)
  const finalPosition = finalDistribution.A >= finalDistribution.B ? Choice.A : Choice.B;

  // Calculate metrics
  const metrics = calculateGroupMetrics(
    props.voteHistory,
    props.memberVoteChanges,
    finalDistribution,
    props.members.length
  );

  // Determine state
  const state = determineConfrontationState(metrics);

  return {
    metaGroup: props.metaGroup,
    members: props.members,
    voteHistory: props.voteHistory,
    finalPosition,
    finalDistribution,
    state,
    metrics,
  };
}

/**
 * Create a player record for a confrontation
 */
export function createPlayerRecord(props: {
  playerId: string;
  groupIndex: GroupIndex;
  finalVote: Choice | null;
  voteChangeCount: number;
  groupFinalPosition: Choice;
}): ConfrontationPlayerRecord {
  return {
    playerId: props.playerId,
    groupIndex: props.groupIndex,
    finalVote: props.finalVote,
    voteChangeCount: props.voteChangeCount,
    alignedWithMajority: props.finalVote === props.groupFinalPosition,
  };
}

/**
 * Create a complete confrontation result
 */
export function createConfrontationResult(props: {
  confrontationId: string;
  timestamp: string;
  durationMs: number;
  dilemmaId: string;
  groups: [ConfrontationGroup, ConfrontationGroup];
  playerRecords: ConfrontationPlayerRecord[];
}): ConfrontationResult {
  return {
    confrontationId: props.confrontationId,
    timestamp: props.timestamp,
    durationMs: props.durationMs,
    dilemmaId: props.dilemmaId,
    groups: props.groups,
    playerRecords: props.playerRecords,
  };
}

/**
 * Check if confrontation resulted in same position for both groups
 */
export function groupsReachedConsensus(result: ConfrontationResult): boolean {
  return result.groups[0].finalPosition === result.groups[1].finalPosition;
}

/**
 * Get the winning position (the one with more total votes)
 */
export function getWinningPosition(result: ConfrontationResult): Choice {
  const totalA = result.groups[0].finalDistribution.A + result.groups[1].finalDistribution.A;
  const totalB = result.groups[0].finalDistribution.B + result.groups[1].finalDistribution.B;
  return totalA >= totalB ? Choice.A : Choice.B;
}

/**
 * Calculate total participants in confrontation
 */
export function getTotalParticipants(result: ConfrontationResult): number {
  return result.groups[0].members.length + result.groups[1].members.length;
}

/**
 * Get players who didn't align with their group's majority
 */
export function getDissenters(result: ConfrontationResult): ConfrontationPlayerRecord[] {
  return result.playerRecords.filter(r => !r.alignedWithMajority);
}

/**
 * Get players with high vote change counts (potential indicators of pressure susceptibility)
 */
export function getHighOscillators(
  result: ConfrontationResult,
  threshold: number = 3
): ConfrontationPlayerRecord[] {
  return result.playerRecords.filter(r => r.voteChangeCount >= threshold);
}
