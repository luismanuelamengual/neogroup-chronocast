import { DB, Schema } from '@neogroup/neorm'

/**
 * The whole schema of ChronoCast (docs/PLAN.md, section 15.4).
 *
 * The DDL is engine-agnostic (neorm's `Schema` builder compiles it to
 * PostgreSQL in production and to SQLite in tests):
 *
 *   - cards / card_backs → the id of each card and of each card back of the catalog (see below)
 *   - users / email_verification_tokens / password_reset_tokens → authentication
 *   - user_cards / decks / deck_cards → the collection and the saved decks
 *   - user_card_backs → the card backs bought in the shop (`default` is everyone's and is not bought)
 *   - matches → online (PvP) rooms and matches (the ones against the CPU are not stored)
 *   - campaign_progress → how far each player got in each hero's campaign
 *
 * `users.rating` is the Prestige (Elo-like rating of public PvP matches),
 * `users.gold` the gold to spend in the shop and `users.xp` / `users.level`
 * the experience and the level it gives (the level opens the rarities of the
 * shop).
 *
 * The card catalog (every file of cards/) and the card backs
 * (data/cardBacks.ts) live in the code; `cards` and `card_backs` only give
 * each one a numeric id, and the other tables reference them by that id (a
 * foreign key), never by their key. The rows are not inserted here:
 * `syncCards` (app/(protected)/(cards)/services/cardIds.ts) adds the ones of
 * the catalogs that are missing after every `yarn db:migrate` (and the app
 * does it too the first time it reads the ids). An id, once given, never
 * changes and is never reused: a card that leaves the catalog keeps its row.
 */
export default {
  name: '001-create-tables',

  async up(): Promise<void> {
    await DB.transaction(async () => {
      // `key` is the card's id in the code (the name of its file, e.g. 'legate-varro').
      await Schema.createIfNotExists('cards', (table) => {
        table.increments('id')
        table.string('key', 80).unique()
      })

      // `key` is the back's id in the code (data/cardBacks.ts, e.g. 'default', 'neon').
      await Schema.createIfNotExists('card_backs', (table) => {
        table.increments('id')
        table.string('key', 40).unique()
      })

      await Schema.createIfNotExists('users', (table) => {
        table.increments('id')
        table.string('email', 255).unique()
        table.string('passwordHash', 255).nullable()
        table.string('name', 60).nullable()
        table.string('lastName', 60).nullable()
        table.string('nickname', 60).nullable()
        // Language chosen by the player ('en' | 'es', see app/i18n/config.ts): app and emails.
        table.string('locale', 5).default('en')
        table.boolean('emailVerified').default(false)
        table.boolean('active').default(true)
        table.integer('rating').default(1200)
        table.integer('gold').default(0)
        // Total experience earned and the level it gives (kept in sync by grantXp).
        table.integer('xp').default(0)
        table.integer('level').default(1)
        // The hero chosen on the first visit (null: not chosen yet).
        table.integer('starterHeroId').nullable()
        // The pity counter of the packs.
        table.integer('packsWithoutLegendary').default(0)
        // The first win of the day pays extra (epoch ms).
        table.bigInteger('lastWinAt').nullable()
        // Public matches played (the ranking lists who played).
        table.integer('pvpMatches').default(0)
        // The deck every game mode plays with. Null: the most recently edited playable deck.
        table.integer('activeDeckId').nullable()
        // Quick matches against the CPU are not stored: the id of the last ticket dealt (null once
        // claimed) and the prizes paid on `quickPrizesDay` (the start of that UTC day, epoch ms).
        table.integer('quickTicketId').nullable()
        table.bigInteger('quickPrizesDay').nullable()
        table.integer('quickPrizes').default(0)
        table.timestamp('createdAt').useCurrent()

        table.foreign('starterHeroId').references('id').on('cards')
      })

      await Schema.createIfNotExists('email_verification_tokens', (table) => {
        table.increments('id')
        table.integer('userId')
        table.string('token', 128).unique()
        table.timestamp('expiresAt')
        table.timestamp('createdAt').useCurrent()

        table.foreign('userId').references('id').on('users').cascadeOnDelete()
      })

      await Schema.createIfNotExists('password_reset_tokens', (table) => {
        table.increments('id')
        table.integer('userId')
        table.string('token', 128).unique()
        table.timestamp('expiresAt')
        table.timestamp('createdAt').useCurrent()

        table.foreign('userId').references('id').on('users').cascadeOnDelete()
      })

      // How many copies of each card a player owns (heroes included).
      await Schema.createIfNotExists('user_cards', (table) => {
        table.increments('id')
        table.integer('userId')
        table.integer('cardId')
        table.integer('quantity').default(0)

        table.unique(['userId', 'cardId'])
        table.foreign('userId').references('id').on('users').cascadeOnDelete()
        table.foreign('cardId').references('id').on('cards')
      })

      // The saved decks: a hero and the count of each card.
      await Schema.createIfNotExists('decks', (table) => {
        table.increments('id')
        table.integer('userId')
        table.string('name', 60)
        table.integer('heroId')
        // The back its cards show face down (app/(protected)/(cards)/data/cardBacks.ts).
        table.integer('cardBackId')
        table.timestamp('createdAt').useCurrent()
        table.timestamp('updatedAt').useCurrent()

        table.index('userId')
        table.foreign('userId').references('id').on('users').cascadeOnDelete()
        table.foreign('heroId').references('id').on('cards')
        table.foreign('cardBackId').references('id').on('card_backs')
      })

      await Schema.createIfNotExists('deck_cards', (table) => {
        table.increments('id')
        table.integer('deckId')
        table.integer('cardId')
        table.integer('count')

        table.unique(['deckId', 'cardId'])
        table.foreign('deckId').references('id').on('decks').cascadeOnDelete()
        table.foreign('cardId').references('id').on('cards')
      })

      // The card backs each player bought in the shop (data/cardBacks.ts).
      await Schema.createIfNotExists('user_card_backs', (table) => {
        table.increments('id')
        table.integer('userId')
        table.integer('backId')
        table.timestamp('createdAt').useCurrent()

        table.unique(['userId', 'backId'])
        table.foreign('userId').references('id').on('users').cascadeOnDelete()
        table.foreign('backId').references('id').on('card_backs')
      })

      // The players and a copy of their decks, the engine state (JSON), the
      // timelines of the phase being programmed, the last resolution (to
      // animate it), the deadline and an optimistic lock (`version`). Times
      // the logic compares are epoch milliseconds.
      await Schema.createIfNotExists('matches', (table) => {
        table.increments('id')
        table.string('visibility', 10)
        table.string('code', 6).nullable()
        table.string('status', 12)
        table.integer('playerA')
        table.integer('playerB').nullable()
        table.integer('heroA')
        table.integer('heroB').nullable()
        table.text('deckA')
        table.text('deckB').nullable()
        table.integer('seed').nullable()
        table.text('state').nullable()
        table.text('planA').nullable()
        table.text('planB').nullable()
        table.text('lastResolution').nullable()
        table.integer('version').default(0)
        table.bigInteger('phaseDeadline').nullable()
        table.bigInteger('expiresAt').nullable()
        table.text('result').nullable()
        table.text('rewards').nullable()
        table.integer('winnerId').nullable()
        table.bigInteger('finishedAt').nullable()
        table.timestamp('createdAt').useCurrent()

        table.index('status')
        table.index('code')
        table.foreign('playerA').references('id').on('users').cascadeOnDelete()
        table.foreign('heroA').references('id').on('cards')
        table.foreign('heroB').references('id').on('cards')
      })

      // `stage` is the last battle won (0 to 10); `completedAt` (epoch ms) is
      // set when the boss falls, together with the exclusive card.
      await Schema.createIfNotExists('campaign_progress', (table) => {
        table.increments('id')
        table.integer('userId')
        table.integer('heroId')
        table.integer('stage').default(0)
        table.bigInteger('completedAt').nullable()

        table.unique(['userId', 'heroId'])
        table.foreign('userId').references('id').on('users').cascadeOnDelete()
        table.foreign('heroId').references('id').on('cards')
      })
    })
  }
}
