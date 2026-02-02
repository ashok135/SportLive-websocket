import {
  pgTable,
  pgEnum,
  serial,
  text,
  integer,
  timestamp,
  jsonb,
} from 'drizzle-orm/pg-core';

/**
 * ENUM: match_status
 * Represents the lifecycle of a match
 */
export const matchStatusEnum = pgEnum('match_status', [
  'scheduled',
  'live',
  'finished',
]);

/**
 * TABLE: matches
 * Core match entity for all sports
 */
export const matches = pgTable('matches', {
  id: serial('id').primaryKey(),

  sport: text('sport').notNull(),

  homeTeam: text('home_team').notNull(),
  awayTeam: text('away_team').notNull(),

  status: matchStatusEnum('status')
    .notNull()
    .default('scheduled'),

  startTime: timestamp('start_time', { withTimezone: true }).notNull(),
  endTime: timestamp('end_time', { withTimezone: true }),

  homeScore: integer('home_score').notNull().default(0),
  awayScore: integer('away_score').notNull().default(0),

  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/**
 * TABLE: commentary
 * Real-time match events (ball-by-ball, play-by-play, etc.)
 */
export const commentary = pgTable('commentary', {
  id: serial('id').primaryKey(),

  matchId: integer('match_id')
    .notNull()
    .references(() => matches.id, { onDelete: 'cascade' }),

  minute: integer('minute'), // match minute (or over / time unit)
  sequence: integer('sequence').notNull(), // ordering within the same minute

  period: text('period'), // e.g. "1st Half", "Q3", "Over 15"
  eventType: text('event_type').notNull(), // goal, foul, six, wicket, etc.

  actor: text('actor'), // player / referee / system
  team: text('team'), // home / away / team name

  message: text('message').notNull(),

  metadata: jsonb('metadata'), // flexible event-specific data

  tags: text('tags').array(), // ["goal", "penalty", "var"]

  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});
