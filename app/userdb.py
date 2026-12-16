"""User data storage (SQLAlchemy Core): SQLite file locally, Postgres via DATABASE_URL on Render.

Timestamps are integer unix seconds so the same schema/queries work on both dialects.
Tables are created idempotently on startup; a ``schema_migrations`` table records applied versions.
"""
from __future__ import annotations

import json
import time
from pathlib import Path

import sqlalchemy as sa
from sqlalchemy import event
from sqlalchemy.exc import IntegrityError

metadata = sa.MetaData()

BigInt = sa.BigInteger().with_variant(sa.Integer, "sqlite")  # sqlite only autoincrements INTEGER PKs

users = sa.Table(
    "users", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("username", sa.String(32), nullable=False),
    sa.Column("username_lower", sa.String(32), nullable=False, unique=True),
    sa.Column("email", sa.String(254), nullable=False),
    sa.Column("email_lower", sa.String(254), nullable=False, unique=True),
    sa.Column("password_hash", sa.String(255), nullable=False),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("last_login_at", sa.BigInteger),
    sa.Column("first_name", sa.String(40)),                    # shown on profiles; accounts from before v4 get the
    sa.Column("last_name", sa.String(40)),                     # placeholder "User Name" until they set their own
    sa.Column("avatar_at", sa.BigInteger),                     # profile photo version (unix time), NULL = none
    sa.Column("google_sub", sa.String(64)),                    # Google account id ("Continue with Google"), NULL = none;
                                                               # unique through ix_users_google_sub (migration v8)
    sa.Column("newsletter_at", sa.BigInteger),                 # when they agreed to the newsletter, NULL = not subscribed
)

# Accounts made with Google have no password until they set one: this marker never verifies (not an argon2 hash).
NO_PASSWORD = "!"


# Profile photos: one small re-encoded WebP per user (about 20-60 KB), served from /api/avatars/<id>.webp
avatars = sa.Table(
    "avatars", metadata,
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("data", sa.LargeBinary, nullable=False),
    sa.Column("mime", sa.String(20), nullable=False),
    sa.Column("updated_at", sa.BigInteger, nullable=False),
)

# In-app notifications (friend requests, accepted requests, reminders). Read by polling; capped per user.
notifications = sa.Table(
    "notifications", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
    sa.Column("kind", sa.String(24), nullable=False),            # friend_request | friend_accept | name_reminder
    sa.Column("actor_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE")),
    sa.Column("ref", sa.String(120)),                            # e.g. a perfume id, for future kinds
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("read_at", sa.BigInteger),
    sa.Index("ix_notifications_user_id_id", "user_id", "id"),
)

# Public reviews: one per user and perfume (rating required, text and longevity / sillage optional)
reviews = sa.Table(
    "reviews", metadata,
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("perfume_id", sa.Integer, primary_key=True),
    sa.Column("rating", sa.SmallInteger, nullable=False),        # 1..5
    sa.Column("longevity", sa.SmallInteger),                     # 1..5 | NULL
    sa.Column("sillage", sa.SmallInteger),                       # 1..5 | NULL
    sa.Column("body", sa.Text),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("updated_at", sa.BigInteger, nullable=False),
    sa.Index("ix_reviews_perfume", "perfume_id", "updated_at"),
)

sessions = sa.Table(
    "sessions", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True),
    sa.Column("token_hash", sa.String(64), nullable=False, unique=True),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("last_seen_at", sa.BigInteger, nullable=False),
    sa.Column("expires_at", sa.BigInteger, nullable=False, index=True),
)

# "Forgot password?" links: only a SHA-256 of the emailed token is stored. A link works once, until expires_at.
password_resets = sa.Table(
    "password_resets", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True),
    sa.Column("token_hash", sa.String(64), nullable=False, unique=True),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("expires_at", sa.BigInteger, nullable=False, index=True),
    sa.Column("used_at", sa.BigInteger),
)

favorites = sa.Table(
    "favorites", metadata,
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("kind", sa.String(8), primary_key=True),          # perfume | note
    sa.Column("ref", sa.String(120), primary_key=True),         # perfume id or note slug
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("seq", BigInt, nullable=False, default=0),        # tie-breaker for same-second inserts
)

perfume_status = sa.Table(
    "perfume_status", metadata,
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("perfume_id", sa.Integer, primary_key=True),
    sa.Column("status", sa.String(10)),                         # owned | tried | wishlist | NULL
    sa.Column("rating", sa.SmallInteger),                       # 1..5 | NULL
    sa.Column("note", sa.Text),                                 # private, short
    sa.Column("updated_at", sa.BigInteger, nullable=False),
    sa.Column("rank_pos", sa.Integer),                          # 1-based place on the owner's leaderboard (owned only), NULL = unranked
)

# community layering combos: one row per unordered perfume pair (a_id < b_id), votes counted from layer_votes
layer_combos = sa.Table(
    "layer_combos", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("a_id", sa.Integer, nullable=False),
    sa.Column("b_id", sa.Integer, nullable=False),
    sa.Column("created_by", BigInt, sa.ForeignKey("users.id", ondelete="SET NULL")),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("up", sa.Integer, nullable=False, default=0),
    sa.Column("down", sa.Integer, nullable=False, default=0),
    sa.UniqueConstraint("a_id", "b_id", name="uq_layer_combo_pair"),
    sa.Index("ix_layer_combos_b", "b_id"),
)

layer_votes = sa.Table(
    "layer_votes", metadata,
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("combo_id", BigInt, sa.ForeignKey("layer_combos.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("vote", sa.SmallInteger, nullable=False),          # +1 | -1
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Index("ix_layer_votes_combo", "combo_id"),
)

saved_searches = sa.Table(
    "saved_searches", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True),
    sa.Column("kind", sa.String(10), nullable=False),           # combine | pyramid
    sa.Column("name", sa.String(80), nullable=False),
    sa.Column("name_lower", sa.String(80), nullable=False),
    sa.Column("state", sa.Text, nullable=False),                # JSON object of view params
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("updated_at", sa.BigInteger, nullable=False),
    sa.UniqueConstraint("user_id", "kind", "name_lower", name="uq_saved_user_kind_name"),
)

history = sa.Table(
    "history", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
    sa.Column("kind", sa.String(10), nullable=False),           # view | like | pyramid | combine
    sa.Column("ref", sa.String(400), nullable=False),           # perfume id, or the canonical query string
    sa.Column("label", sa.String(240), nullable=False),
    sa.Column("state", sa.Text),                                # JSON, for pyramid/combine
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Index("ix_history_user_id_id", "user_id", "id"),
)

meta = sa.Table(
    "meta", metadata,
    sa.Column("key", sa.String(80), primary_key=True),
    sa.Column("value", sa.Text, nullable=False),
)

# Friends: one row per pair. A pending request goes requester -> addressee; accepting flips status to accepted.
friendships = sa.Table(
    "friendships", metadata,
    sa.Column("requester_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("addressee_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("status", sa.String(10), nullable=False),          # pending | accepted
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("updated_at", sa.BigInteger, nullable=False),
    sa.Index("ix_friendships_addressee", "addressee_id"),
)

# First-party analytics: one row per page view in the app (no IP address is stored). `visitor` is a random id the
# browser keeps in localStorage; `tz` is the device's time zone (a rough location without any IP lookup).
page_views = sa.Table(
    "page_views", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("ts", sa.BigInteger, nullable=False),
    sa.Column("visitor", sa.String(40), nullable=False),
    sa.Column("session", sa.String(40)),
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="SET NULL")),
    sa.Column("path", sa.String(200), nullable=False),
    sa.Column("ref_host", sa.String(120)),
    sa.Column("device", sa.String(10)),
    sa.Column("browser", sa.String(24)),
    sa.Column("tz", sa.String(64)),
    sa.Index("ix_page_views_ts", "ts"),
    sa.Index("ix_page_views_user_ts", "user_id", "ts"),
)

# ---- marketplace ---------------------------------------------------------------------------------------------
# Delivery address: one per member, private (shown to nobody; kept for deliveries and gifts later on).
addresses = sa.Table(
    "addresses", metadata,
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("recipient", sa.String(80)),
    sa.Column("phone", sa.String(32)),
    sa.Column("formatted", sa.String(300), nullable=False),     # one line, as the address search returned it
    sa.Column("building", sa.String(120)),
    sa.Column("unit", sa.String(40)),                           # apartment / villa / office number
    sa.Column("floor", sa.String(20)),
    sa.Column("street", sa.String(160)),
    sa.Column("area", sa.String(120)),
    sa.Column("city", sa.String(80)),
    sa.Column("region", sa.String(80)),
    sa.Column("country", sa.String(2)),                         # ISO 3166-1 alpha-2
    sa.Column("postal_code", sa.String(20)),
    sa.Column("instructions", sa.String(300)),
    sa.Column("lat", sa.Float, nullable=False),
    sa.Column("lng", sa.Float, nullable=False),
    sa.Column("place_id", sa.String(300)),
    sa.Column("updated_at", sa.BigInteger, nullable=False),
)

# A bottle for sale. Catalogue perfumes go live at once; custom ones (not in the catalogue) wait for the owner's review.
listings = sa.Table(
    "listings", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("seller_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
    sa.Column("perfume_id", sa.Integer),                         # NULL = custom (see custom_name / custom_brand)
    sa.Column("custom_name", sa.String(120)),
    sa.Column("custom_brand", sa.String(120)),
    sa.Column("status", sa.String(10), nullable=False),          # pending | active | rejected | sold | withdrawn | removed
    sa.Column("ml_total", sa.Integer, nullable=False),
    sa.Column("ml_left", sa.Integer, nullable=False),
    sa.Column("price_minor", sa.BigInteger, nullable=False),     # price x 100
    sa.Column("currency", sa.String(3), nullable=False),
    sa.Column("box", sa.Boolean, nullable=False, default=False),
    sa.Column("tester", sa.Boolean, nullable=False, default=False),
    sa.Column("description", sa.Text),
    sa.Column("lat", sa.Float, nullable=False),                  # exact pickup point: only the seller sees it
    sa.Column("lng", sa.Float, nullable=False),
    sa.Column("area", sa.String(120)),                           # public: neighbourhood / district
    sa.Column("city", sa.String(80)),
    sa.Column("country", sa.String(2)),
    sa.Column("formatted", sa.String(300)),                      # private pickup address line
    sa.Column("review_note", sa.String(300)),                    # why a custom listing was rejected
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("updated_at", sa.BigInteger, nullable=False),
    sa.Column("reviewed_at", sa.BigInteger),
    sa.Index("ix_listings_status_created", "status", "created_at"),
    sa.Index("ix_listings_perfume", "perfume_id"),
    sa.Index("ix_listings_seller", "seller_id"),
)

listing_photos = sa.Table(
    "listing_photos", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("listing_id", BigInt, sa.ForeignKey("listings.id", ondelete="CASCADE"), nullable=False, index=True),
    sa.Column("data", sa.LargeBinary, nullable=False),
    sa.Column("mime", sa.String(20), nullable=False),
    sa.Column("created_at", sa.BigInteger, nullable=False),
)

# Buyer <-> seller messages about one listing.
conversations = sa.Table(
    "conversations", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("listing_id", BigInt, sa.ForeignKey("listings.id", ondelete="SET NULL")),
    sa.Column("buyer_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
    sa.Column("seller_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("last_at", sa.BigInteger, nullable=False),
    sa.Column("buyer_read_id", BigInt, nullable=False, default=0),    # last message id each side has seen
    sa.Column("seller_read_id", BigInt, nullable=False, default=0),
    sa.UniqueConstraint("listing_id", "buyer_id", name="uq_conversation_listing_buyer"),
    sa.Index("ix_conversations_buyer", "buyer_id", "last_at"),
    sa.Index("ix_conversations_seller", "seller_id", "last_at"),
)

messages = sa.Table(
    "messages", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("conversation_id", BigInt, sa.ForeignKey("conversations.id", ondelete="CASCADE"), nullable=False),
    sa.Column("sender_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
    sa.Column("body", sa.Text, nullable=False),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Index("ix_messages_conversation_id", "conversation_id", "id"),
)

# "Looking to buy": matched against new listings of the same catalogue perfume.
wanted = sa.Table(
    "wanted", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True),
    sa.Column("perfume_id", sa.Integer, nullable=False),
    sa.Column("max_price_minor", sa.BigInteger),
    sa.Column("currency", sa.String(3)),
    sa.Column("min_ml", sa.Integer),
    sa.Column("lat", sa.Float),
    sa.Column("lng", sa.Float),
    sa.Column("radius_km", sa.Integer),
    sa.Column("area", sa.String(120)),
    sa.Column("note", sa.String(300)),
    sa.Column("status", sa.String(10), nullable=False),          # active | closed
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Index("ix_wanted_perfume_status", "perfume_id", "status"),
)

# ---- new-release discovery (admin only) ---------------------------------------------------------------------
# Candidates found by research runs, reviewed by the owner, then published into the catalogue (merged at start-up).
discovery_runs = sa.Table(
    "discovery_runs", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("kind", sa.String(12), nullable=False),            # discover | complete | full | import
    sa.Column("status", sa.String(12), nullable=False),          # queued | running | done | failed | cancelled | interrupted
    sa.Column("model", sa.String(40)),
    sa.Column("params", sa.Text),                                # JSON
    sa.Column("stats", sa.Text),                                 # JSON: units, found, new, updated, searches, tokens, cost_usd
    sa.Column("log", sa.Text),                                   # recent progress lines
    sa.Column("error", sa.Text),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("started_at", sa.BigInteger),
    sa.Column("finished_at", sa.BigInteger),
)

discovery_items = sa.Table(
    "discovery_items", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("key", sa.String(300), nullable=False, unique=True),  # normalized brand | name | concentration
    sa.Column("brand", sa.String(120), nullable=False),
    sa.Column("name", sa.String(160), nullable=False),
    sa.Column("concentration", sa.String(40)),
    sa.Column("gender", sa.String(10)),
    sa.Column("release_date", sa.String(10)),                     # YYYY | YYYY-MM | YYYY-MM-DD
    sa.Column("release_status", sa.String(10)),                   # released | announced
    sa.Column("perfumers", sa.Text),                              # JSON list
    sa.Column("notes", sa.Text),                                  # JSON {top, middle, base, general}
    sa.Column("family", sa.String(80)),
    sa.Column("description", sa.Text),
    sa.Column("image_url", sa.String(1000)),                      # where the image came from
    sa.Column("official_url", sa.String(1000)),
    sa.Column("sources", sa.Text),                                # JSON list of {url, title, kind, supports}
    sa.Column("confidence", sa.Text),                             # JSON {field: 0..1}
    sa.Column("overall", sa.Float, nullable=False, default=0.0),
    sa.Column("missing", sa.Text),                                # JSON list of required fields still missing
    sa.Column("state", sa.String(12), nullable=False),            # incomplete | complete | duplicate | approved | published | rejected
    sa.Column("duplicate_of", sa.Integer),                        # catalogue perfume id it seems to repeat
    sa.Column("perfume_id", sa.Integer),                          # id in the catalogue once approved (>= 10,000,000)
    sa.Column("review_note", sa.String(300)),
    sa.Column("comment", sa.Text),                                # researcher's doubts / conflicts
    sa.Column("origin", sa.String(60)),
    sa.Column("first_run_id", BigInt),
    sa.Column("last_run_id", BigInt),
    sa.Column("attempts", sa.Integer, nullable=False, default=0),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Column("updated_at", sa.BigInteger, nullable=False),
    sa.Column("reviewed_at", sa.BigInteger),
    sa.Column("published_at", sa.BigInteger),
    sa.Column("gaps", sa.Text),                                   # JSON {field: {attempts, last_at, next_at, stopped}}: the backlog
    sa.Column("pending", sa.Text),                                # JSON {field: {value, confidence, sources, found_at}}: changes to review
    sa.Column("approved_by", sa.String(10)),                      # owner | auto
    sa.Column("image_check", sa.String(300)),                     # "ok" or "no: <reason>" (vision check of the bottle image)
    sa.Index("ix_discovery_items_state", "state", "overall"),
)

discovery_images = sa.Table(
    "discovery_images", metadata,
    sa.Column("item_id", BigInt, sa.ForeignKey("discovery_items.id", ondelete="CASCADE"), primary_key=True),
    sa.Column("data", sa.LargeBinary, nullable=False),
    sa.Column("mime", sa.String(20), nullable=False),
    sa.Column("source_url", sa.String(1000)),
    sa.Column("fetched_at", sa.BigInteger, nullable=False),
)

# No longer used: the retired admin "Note photos" review (note images are now generated, see data/note_images). The table
# stays defined because migration v9 creates it, so existing databases and fresh ones keep the same schema history.
note_photo_reviews = sa.Table(
    "note_photo_reviews", metadata,
    sa.Column("slug", sa.String(160), primary_key=True),
    sa.Column("verdict", sa.String(10), nullable=False),        # keep | reject
    sa.Column("file", sa.String(300)),                          # the Commons file kept (one of the note's candidates)
    sa.Column("decided_at", sa.BigInteger, nullable=False),
)

# Wear log: one row per perfume worn. `day` is the member's local date (YYYY-MM-DD) when they logged it; perfumes
# worn layered together share `layer_group` (the id of the pair's first row).
wears = sa.Table(
    "wears", metadata,
    sa.Column("id", BigInt, primary_key=True, autoincrement=True),
    sa.Column("user_id", BigInt, sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
    sa.Column("perfume_id", sa.Integer, nullable=False),
    sa.Column("sprays", sa.SmallInteger, nullable=False),
    sa.Column("day", sa.String(10), nullable=False),
    sa.Column("layer_group", sa.BigInteger),
    sa.Column("created_at", sa.BigInteger, nullable=False),
    sa.Index("ix_wears_user_day", "user_id", "day"),
)

schema_migrations = sa.Table(
    "schema_migrations", metadata,
    sa.Column("version", sa.Integer, primary_key=True),
    sa.Column("applied_at", sa.BigInteger, nullable=False),
)

SCHEMA_VERSION = 7  # bump + add a step in _MIGRATIONS when the schema changes
HISTORY_CAP = 200
SAVED_CAP = 100
COLLECTION_CAP = 5000   # longest leaderboard accepted in one order update
STATUSES = ("owned", "tried", "wishlist")
PLACEHOLDER_NAME = ("User", "Name")   # what accounts from before names existed are called until they change it
NOTIFY_CAP = 200                      # newest notifications kept per user


def _now() -> int:
    return int(time.time())


def make_engine(url: str) -> sa.Engine:
    if url.startswith("sqlite"):
        db_file = sa.engine.make_url(url).database
        if db_file and db_file != ":memory:":
            Path(db_file).parent.mkdir(parents=True, exist_ok=True)
        eng = sa.create_engine(url, connect_args={"check_same_thread": False, "timeout": 15}, pool_pre_ping=True)

        @event.listens_for(eng, "connect")
        def _pragmas(dbapi_con, _rec):  # noqa: ANN001
            cur = dbapi_con.cursor()
            cur.execute("PRAGMA foreign_keys=ON")
            cur.execute("PRAGMA journal_mode=WAL")
            cur.execute("PRAGMA synchronous=NORMAL")
            cur.close()
        return eng
    return sa.create_engine(url, pool_size=3, max_overflow=2, pool_pre_ping=True, pool_recycle=1800)


def _dialect_insert(eng: sa.Engine):
    if eng.dialect.name == "postgresql":
        from sqlalchemy.dialects.postgresql import insert
    else:
        from sqlalchemy.dialects.sqlite import insert
    return insert


def _migrate_v1(conn):
    metadata.create_all(conn)  # CREATE TABLE IF NOT EXISTS semantics (checkfirst)


def _migrate_v2(conn):
    """Collection leaderboard (perfume_status.rank_pos) + community layering combos / votes.
    A database created after this change already has both from v1's create_all."""
    cols = {c["name"] for c in sa.inspect(conn).get_columns("perfume_status")}
    if "rank_pos" not in cols:
        conn.execute(sa.text("ALTER TABLE perfume_status ADD COLUMN rank_pos INTEGER"))
    metadata.create_all(conn, tables=[layer_combos, layer_votes])


def _migrate_v3(conn):
    """Friends (friend requests and friendships)."""
    metadata.create_all(conn, tables=[friendships])


def _migrate_v4(conn):
    """Names and profile photos on users, plus avatars, notifications and reviews.
    Existing accounts are called "User Name" until they set their own (they are reminded once at sign-in)."""
    cols = {c["name"] for c in sa.inspect(conn).get_columns("users")}
    for col, typ in (("first_name", "VARCHAR(40)"), ("last_name", "VARCHAR(40)"), ("avatar_at", "BIGINT")):
        if col not in cols:
            conn.execute(sa.text(f"ALTER TABLE users ADD COLUMN {col} {typ}"))
    conn.execute(users.update().where(users.c.first_name.is_(None)).values(first_name=PLACEHOLDER_NAME[0]))
    conn.execute(users.update().where(users.c.last_name.is_(None)).values(last_name=PLACEHOLDER_NAME[1]))
    metadata.create_all(conn, tables=[avatars, notifications, reviews])


def _migrate_v5(conn):
    """First-party analytics (page views)."""
    metadata.create_all(conn, tables=[page_views])


def _migrate_v6(conn):
    """Marketplace: delivery addresses, listings + photos, buyer/seller messages, wanted requests (new tables only)."""
    metadata.create_all(conn, tables=[addresses, listings, listing_photos, conversations, messages, wanted])


def _migrate_v7(conn):
    """New-release discovery: research runs, candidate perfumes and their images (new tables only)."""
    metadata.create_all(conn, tables=[discovery_runs, discovery_items, discovery_images])


def _migrate_v8(conn):
    """Sign in with Google (users.google_sub) and newsletter consent (users.newsletter_at)."""
    cols = {c["name"] for c in sa.inspect(conn).get_columns("users")}
    if "google_sub" not in cols:
        conn.execute(sa.text("ALTER TABLE users ADD COLUMN google_sub VARCHAR(64)"))
    if "newsletter_at" not in cols:
        conn.execute(sa.text("ALTER TABLE users ADD COLUMN newsletter_at BIGINT"))
    conn.execute(sa.text("CREATE UNIQUE INDEX IF NOT EXISTS ix_users_google_sub ON users (google_sub)"))


def _migrate_v9(conn):
    """Note photo review decisions (new table only)."""
    metadata.create_all(conn, tables=[note_photo_reviews])


def _migrate_v10(conn):
    """New-release backlog: per-field research gaps, changes waiting for review, who approved, image check."""
    cols = {c["name"] for c in sa.inspect(conn).get_columns("discovery_items")}
    for col, typ in (("gaps", "TEXT"), ("pending", "TEXT"), ("approved_by", "VARCHAR(10)"),
                     ("image_check", "VARCHAR(300)")):
        if col not in cols:
            conn.execute(sa.text(f"ALTER TABLE discovery_items ADD COLUMN {col} {typ}"))


def _migrate_v11(conn):
    """Self-service password reset links (new table only)."""
    metadata.create_all(conn, tables=[password_resets])


def _migrate_v12(conn):
    """Wear log (new table only)."""
    metadata.create_all(conn, tables=[wears])


_MIGRATIONS = {1: _migrate_v1, 2: _migrate_v2, 3: _migrate_v3, 4: _migrate_v4, 5: _migrate_v5, 6: _migrate_v6,
               7: _migrate_v7, 8: _migrate_v8, 9: _migrate_v9, 10: _migrate_v10, 11: _migrate_v11,
               12: _migrate_v12}


def init_schema(eng: sa.Engine) -> None:
    """Idempotent: safe to run on every start, and from several processes at once."""
    with eng.begin() as conn:
        if eng.dialect.name == "postgresql":
            conn.execute(sa.text("SELECT pg_advisory_xact_lock(72727401)"))
        metadata.create_all(conn, tables=[schema_migrations])
        done = {r[0] for r in conn.execute(sa.select(schema_migrations.c.version))}
        for v in sorted(_MIGRATIONS):
            if v not in done:
                _MIGRATIONS[v](conn)
                conn.execute(schema_migrations.insert().values(version=v, applied_at=_now()))


class UserStore:
    def __init__(self, url: str):
        self.url = url
        self.eng = make_engine(url)
        self._insert = _dialect_insert(self.eng)
        init_schema(self.eng)

    def dispose(self):
        self.eng.dispose()

    # ------------------------------------------------------------------ meta
    def get_meta(self, key: str):
        with self.eng.connect() as c:
            return c.execute(sa.select(meta.c.value).where(meta.c.key == key)).scalar()

    def set_meta(self, key: str, value: str):
        with self.eng.begin() as c:
            stmt = self._insert(meta).values(key=key, value=value)
            c.execute(stmt.on_conflict_do_update(index_elements=["key"], set_={"value": stmt.excluded.value}))

    # ------------------------------------------------------------------ users
    def count_users(self) -> int:
        with self.eng.connect() as c:
            return int(c.execute(sa.select(sa.func.count()).select_from(users)).scalar() or 0)

    def create_user(self, username: str, email: str, password_hash: str,
                    first_name: str | None = None, last_name: str | None = None,
                    google_sub: str | None = None, newsletter: bool = False):
        """Returns the user row dict; raises ValueError('username'|'email'|'google') when taken (case-insensitive)."""
        now = _now()
        try:
            with self.eng.begin() as c:
                r = c.execute(users.insert().values(
                    username=username, username_lower=username.lower(), email=email, email_lower=email.lower(),
                    password_hash=password_hash, created_at=now, last_login_at=now,
                    first_name=first_name or PLACEHOLDER_NAME[0], last_name=last_name or PLACEHOLDER_NAME[1],
                    google_sub=google_sub, newsletter_at=now if newsletter else None))
                uid = int(r.inserted_primary_key[0])
        except IntegrityError:
            with self.eng.connect() as c:
                if c.execute(sa.select(users.c.id).where(users.c.username_lower == username.lower())).first():
                    raise ValueError("username")
                if google_sub and c.execute(sa.select(users.c.id).where(users.c.google_sub == google_sub)).first():
                    raise ValueError("google")
            raise ValueError("email")
        return self.get_user(uid)

    def username_taken(self, username: str) -> bool:
        with self.eng.connect() as c:
            return c.execute(sa.select(users.c.id).where(users.c.username_lower == username.lower())).first() is not None

    def user_by_google(self, sub: str):
        with self.eng.connect() as c:
            r = c.execute(sa.select(users).where(users.c.google_sub == sub)).mappings().first()
        return dict(r) if r else None

    def set_newsletter(self, uid: int, on: bool):
        """Subscribe (keeps the first consent time) or unsubscribe."""
        with self.eng.begin() as c:
            if on:
                c.execute(users.update().where(users.c.id == uid, users.c.newsletter_at.is_(None)).values(newsletter_at=_now()))
            else:
                c.execute(users.update().where(users.c.id == uid).values(newsletter_at=None))

    def newsletter_subscribers(self):
        """Everyone subscribed to the newsletter, oldest first (for the admin export)."""
        with self.eng.connect() as c:
            rows = c.execute(sa.select(users.c.email, users.c.first_name, users.c.last_name, users.c.username,
                                       users.c.newsletter_at, users.c.google_sub)
                             .where(users.c.newsletter_at.is_not(None)).order_by(users.c.newsletter_at, users.c.id)).mappings()
            return [dict(r) for r in rows]

    def get_user(self, uid: int):
        with self.eng.connect() as c:
            r = c.execute(sa.select(users).where(users.c.id == uid)).mappings().first()
        return dict(r) if r else None

    def user_by_username(self, username: str):
        with self.eng.connect() as c:
            r = c.execute(sa.select(users).where(users.c.username_lower == username.strip().lower())).mappings().first()
        return dict(r) if r else None

    PERSON_COLS = (users.c.id, users.c.username, users.c.first_name, users.c.last_name, users.c.avatar_at, users.c.created_at)

    def search_users(self, q: str, limit: int = 10, exclude: int | None = None):
        """Usernames starting with q first, then usernames or names containing it. Never matches on email."""
        return self.people(q, limit, 0, exclude)[0] if q.strip() else []

    def people(self, q: str = "", limit: int = 30, offset: int = 0, exclude: int | None = None):
        """The member directory: (rows, total). With q, matches username, first name, last name or the full name
        (usernames starting with q first); without, everyone by name. Rows carry `owned` (collection size)."""
        qn = " ".join(q.strip().lower().split())
        full = sa.func.lower(sa.func.coalesce(users.c.first_name, "") + " " + sa.func.coalesce(users.c.last_name, ""))
        conds = []
        if exclude is not None:
            conds.append(users.c.id != exclude)
        order = []
        if qn:
            like = qn.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
            conds.append(sa.or_(users.c.username_lower.like(f"%{like}%", escape="\\"), full.like(f"%{like}%", escape="\\")))
            order += [sa.case((users.c.username_lower.like(f"{like}%", escape="\\"), 0),
                              (full.like(f"{like}%", escape="\\"), 1), else_=2), sa.func.length(users.c.username)]
        placeholder = sa.and_(users.c.first_name == PLACEHOLDER_NAME[0], users.c.last_name == PLACEHOLDER_NAME[1])
        order += [sa.case((placeholder, 1), else_=0), full, users.c.username_lower]
        owned = (sa.select(sa.func.count()).select_from(perfume_status)
                 .where(perfume_status.c.user_id == users.c.id, perfume_status.c.status == "owned").scalar_subquery())
        where = sa.and_(*conds) if conds else sa.true()
        with self.eng.connect() as c:
            total = int(c.execute(sa.select(sa.func.count()).select_from(users).where(where)).scalar() or 0)
            rows = c.execute(sa.select(*self.PERSON_COLS, owned.label("owned")).where(where)
                             .order_by(*order).limit(limit).offset(offset)).mappings().all()
        return [dict(r) for r in rows], total

    def set_name(self, uid: int, first_name: str, last_name: str):
        with self.eng.begin() as c:
            c.execute(users.update().where(users.c.id == uid).values(first_name=first_name, last_name=last_name))
        return self.get_user(uid)

    # ------------------------------------------------------------------ profile photos
    def set_avatar(self, uid: int, data: bytes, mime: str) -> int:
        now = _now()
        with self.eng.begin() as c:
            stmt = self._insert(avatars).values(user_id=uid, data=data, mime=mime, updated_at=now)
            c.execute(stmt.on_conflict_do_update(index_elements=["user_id"], set_={
                "data": stmt.excluded.data, "mime": stmt.excluded.mime, "updated_at": stmt.excluded.updated_at}))
            c.execute(users.update().where(users.c.id == uid).values(avatar_at=now))
        return now

    def get_avatar(self, uid: int):
        with self.eng.connect() as c:
            r = c.execute(sa.select(avatars.c.data, avatars.c.mime, avatars.c.updated_at).where(avatars.c.user_id == uid)).mappings().first()
        return dict(r) if r else None

    def delete_avatar(self, uid: int):
        with self.eng.begin() as c:
            c.execute(avatars.delete().where(avatars.c.user_id == uid))
            c.execute(users.update().where(users.c.id == uid).values(avatar_at=None))

    # ------------------------------------------------------------------ notifications
    def notify(self, uid: int, kind: str, actor_id: int | None = None, ref: str | None = None):
        """Add a notification (an unread one of the same kind / actor / ref is replaced, so repeats never pile up)."""
        with self.eng.begin() as c:
            same = sa.and_(notifications.c.user_id == uid, notifications.c.kind == kind, notifications.c.read_at.is_(None),
                           notifications.c.actor_id.is_(None) if actor_id is None else notifications.c.actor_id == actor_id,
                           notifications.c.ref.is_(None) if ref is None else notifications.c.ref == ref)
            c.execute(notifications.delete().where(same))
            c.execute(notifications.insert().values(user_id=uid, kind=kind, actor_id=actor_id, ref=ref, created_at=_now()))
            keep = (sa.select(notifications.c.id).where(notifications.c.user_id == uid)
                    .order_by(notifications.c.id.desc()).limit(NOTIFY_CAP).subquery())
            c.execute(notifications.delete().where(notifications.c.user_id == uid,
                                                   notifications.c.id.not_in(sa.select(keep.c.id))))

    def unnotify(self, uid: int, kind: str, actor_id: int | None = None):
        """Withdraw notifications (e.g. a friend request that was cancelled before it was answered)."""
        with self.eng.begin() as c:
            q = notifications.delete().where(notifications.c.user_id == uid, notifications.c.kind == kind)
            if actor_id is not None:
                q = q.where(notifications.c.actor_id == actor_id)
            c.execute(q)

    def mark_read_from(self, uid: int, kind: str, actor_id: int):
        with self.eng.begin() as c:
            c.execute(notifications.update().where(notifications.c.user_id == uid, notifications.c.kind == kind,
                                                   notifications.c.actor_id == actor_id, notifications.c.read_at.is_(None))
                      .values(read_at=_now()))

    def mark_read_ref(self, uid: int, kind: str, ref: str):
        with self.eng.begin() as c:
            c.execute(notifications.update().where(notifications.c.user_id == uid, notifications.c.kind == kind,
                                                   notifications.c.ref == ref, notifications.c.read_at.is_(None))
                      .values(read_at=_now()))

    def has_notification(self, uid: int, kind: str) -> bool:
        with self.eng.connect() as c:
            return c.execute(sa.select(notifications.c.id).where(notifications.c.user_id == uid, notifications.c.kind == kind).limit(1)).first() is not None

    def list_notifications(self, uid: int, limit: int = 30):
        a = users.alias("actor")
        with self.eng.connect() as c:
            rows = c.execute(sa.select(notifications.c.id, notifications.c.kind, notifications.c.ref, notifications.c.created_at,
                                       notifications.c.read_at, a.c.id.label("actor_id"), a.c.username.label("actor_username"),
                                       a.c.first_name.label("actor_first_name"), a.c.last_name.label("actor_last_name"),
                                       a.c.avatar_at.label("actor_avatar_at"))
                             .select_from(notifications.outerjoin(a, a.c.id == notifications.c.actor_id))
                             .where(notifications.c.user_id == uid).order_by(notifications.c.id.desc()).limit(limit)).mappings().all()
        return [dict(r) for r in rows]

    def unread_count(self, uid: int) -> int:
        with self.eng.connect() as c:
            return int(c.execute(sa.select(sa.func.count()).select_from(notifications).where(
                notifications.c.user_id == uid, notifications.c.read_at.is_(None))).scalar() or 0)

    def mark_read(self, uid: int, ids: list[int] | None = None) -> int:
        """Mark the given notifications (or all of them) read; returns how many changed."""
        q = notifications.update().where(notifications.c.user_id == uid, notifications.c.read_at.is_(None))
        if ids is not None:
            q = q.where(notifications.c.id.in_(ids))
        with self.eng.begin() as c:
            return c.execute(q.values(read_at=_now())).rowcount

    # ------------------------------------------------------------------ reviews
    def get_review(self, uid: int, pid: int):
        with self.eng.connect() as c:
            r = c.execute(sa.select(reviews).where(reviews.c.user_id == uid, reviews.c.perfume_id == pid)).mappings().first()
        return dict(r) if r else None

    def put_review(self, uid: int, pid: int, rating: int, longevity: int | None, sillage: int | None, body: str | None):
        now = _now()
        with self.eng.begin() as c:
            stmt = self._insert(reviews).values(user_id=uid, perfume_id=pid, rating=rating, longevity=longevity,
                                                sillage=sillage, body=body, created_at=now, updated_at=now)
            c.execute(stmt.on_conflict_do_update(index_elements=["user_id", "perfume_id"], set_={
                k: getattr(stmt.excluded, k) for k in ("rating", "longevity", "sillage", "body", "updated_at")}))
        return self.get_review(uid, pid)

    def review_count(self, uid: int) -> int:
        with self.eng.connect() as c:
            return int(c.execute(sa.select(sa.func.count()).select_from(reviews).where(reviews.c.user_id == uid)).scalar() or 0)

    def delete_review(self, uid: int, pid: int) -> bool:
        with self.eng.begin() as c:
            return bool(c.execute(reviews.delete().where(reviews.c.user_id == uid, reviews.c.perfume_id == pid)).rowcount)

    def reviews_for(self, pid: int, limit: int = 50, offset: int = 0, first: list[int] | None = None):
        """Reviews of a perfume with their authors, newest first (users in `first`, e.g. friends, before everyone else)."""
        order = [sa.case((reviews.c.user_id.in_(first), 0), else_=1)] if first else []
        with self.eng.connect() as c:
            rows = c.execute(sa.select(reviews, users.c.username, users.c.first_name, users.c.last_name, users.c.avatar_at)
                             .select_from(reviews.join(users, users.c.id == reviews.c.user_id))
                             .where(reviews.c.perfume_id == pid)
                             .order_by(*order, reviews.c.updated_at.desc(), reviews.c.user_id).limit(limit).offset(offset)).mappings().all()
        return [dict(r) for r in rows]

    def review_stats(self, pid: int) -> dict:
        with self.eng.connect() as c:
            dist = dict(c.execute(sa.select(reviews.c.rating, sa.func.count()).where(reviews.c.perfume_id == pid)
                                  .group_by(reviews.c.rating)).all())
            lon, sil, written = c.execute(sa.select(sa.func.avg(reviews.c.longevity), sa.func.avg(reviews.c.sillage),
                                                    sa.func.count(reviews.c.body)).where(reviews.c.perfume_id == pid)).one()
        n = sum(dist.values())
        return {"count": n, "written": int(written or 0),
                "average": round(sum(k * v for k, v in dist.items()) / n, 2) if n else None,
                "distribution": [int(dist.get(k, 0)) for k in (1, 2, 3, 4, 5)],
                "longevity": round(float(lon), 2) if lon is not None else None,
                "sillage": round(float(sil), 2) if sil is not None else None}

    def status_counts(self, pid: int) -> dict:
        """How many members own / tried / wish for a perfume."""
        with self.eng.connect() as c:
            rows = dict(c.execute(sa.select(perfume_status.c.status, sa.func.count()).where(
                perfume_status.c.perfume_id == pid, perfume_status.c.status.isnot(None)).group_by(perfume_status.c.status)).all())
        return {s: int(rows.get(s, 0)) for s in STATUSES}

    def statuses_of(self, pid: int, uids: list[int]) -> dict[int, str]:
        """{user id: status} of these users for one perfume (friends who own / want / tried it)."""
        if not uids:
            return {}
        with self.eng.connect() as c:
            return dict(c.execute(sa.select(perfume_status.c.user_id, perfume_status.c.status).where(
                perfume_status.c.perfume_id == pid, perfume_status.c.user_id.in_(uids), perfume_status.c.status.isnot(None))).all())

    def people_by_id(self, uids: list[int]) -> dict[int, dict]:
        if not uids:
            return {}
        with self.eng.connect() as c:
            return {r["id"]: dict(r) for r in c.execute(sa.select(*self.PERSON_COLS).where(users.c.id.in_(uids))).mappings()}

    def find_user(self, identifier: str):
        ident = identifier.strip().lower()
        col = users.c.email_lower if "@" in ident else users.c.username_lower
        with self.eng.connect() as c:
            r = c.execute(sa.select(users).where(col == ident)).mappings().first()
        return dict(r) if r else None

    def touch_login(self, uid: int):
        with self.eng.begin() as c:
            c.execute(users.update().where(users.c.id == uid).values(last_login_at=_now()))

    def set_password(self, uid: int, password_hash: str, keep_token_hash: str | None = None):
        """Change the hash, sign out every other session and cancel unused "Forgot password?" links."""
        with self.eng.begin() as c:
            c.execute(users.update().where(users.c.id == uid).values(password_hash=password_hash))
            c.execute(password_resets.delete().where(password_resets.c.user_id == uid))
            q = sessions.delete().where(sessions.c.user_id == uid)
            if keep_token_hash:
                q = q.where(sessions.c.token_hash != keep_token_hash)
            c.execute(q)

    # ---- "Forgot password?" links
    def create_password_reset(self, uid: int, token_hash: str, ttl: int):
        """A new link replaces the account's older unused ones; expired rows are cleaned up on the way."""
        now = _now()
        with self.eng.begin() as c:
            c.execute(password_resets.delete().where(sa.or_(
                password_resets.c.expires_at < now,
                sa.and_(password_resets.c.user_id == uid, password_resets.c.used_at.is_(None)))))
            c.execute(password_resets.insert().values(user_id=uid, token_hash=token_hash, created_at=now,
                                                      expires_at=now + ttl))

    def password_reset_user(self, token_hash: str):
        """The user a still-valid (unused, unexpired) link belongs to, or None."""
        with self.eng.connect() as c:
            r = c.execute(sa.select(users).select_from(password_resets.join(users, users.c.id == password_resets.c.user_id))
                          .where(password_resets.c.token_hash == token_hash, password_resets.c.used_at.is_(None),
                                 password_resets.c.expires_at >= _now())).mappings().first()
        return dict(r) if r else None

    def reset_password_with_token(self, token_hash: str, password_hash: str):
        """Use a link once: set the password, sign out every session, retire the account's links. Returns the user
        id, or None when the link is unknown, used or expired (also when two requests race for it)."""
        now = _now()
        with self.eng.begin() as c:
            r = c.execute(sa.select(password_resets.c.id, password_resets.c.user_id).where(
                password_resets.c.token_hash == token_hash, password_resets.c.used_at.is_(None),
                password_resets.c.expires_at >= now)).first()
            if r is None:
                return None
            claimed = c.execute(password_resets.update().where(
                password_resets.c.id == r.id, password_resets.c.used_at.is_(None)).values(used_at=now)).rowcount
            if claimed != 1:
                return None
            uid = r.user_id
            c.execute(users.update().where(users.c.id == uid).values(password_hash=password_hash))
            c.execute(sessions.delete().where(sessions.c.user_id == uid))
            c.execute(password_resets.delete().where(password_resets.c.user_id == uid, password_resets.c.id != r.id))
        return uid

    def update_hash(self, uid: int, password_hash: str):
        with self.eng.begin() as c:
            c.execute(users.update().where(users.c.id == uid).values(password_hash=password_hash))

    # ---- admin helpers
    def list_users(self, q: str = "", limit: int = 500):
        now = _now()

        def cnt(t, *conds):
            return sa.select(sa.func.count()).select_from(t).where(t.c.user_id == users.c.id, *conds).scalar_subquery()

        query = sa.select(
            users.c.id, users.c.username, users.c.email, users.c.created_at, users.c.last_login_at,
            cnt(favorites).label("favorites"),
            cnt(perfume_status, perfume_status.c.status.isnot(None)).label("collection"),
            cnt(saved_searches).label("saved"),
            cnt(sessions, sessions.c.expires_at > now).label("sessions"),
        ).order_by(users.c.created_at.desc(), users.c.id.desc()).limit(limit)
        q = (q or "").strip().lower()
        if q:
            like = "%" + q.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_") + "%"
            query = query.where(sa.or_(users.c.username_lower.like(like, escape="\\"), users.c.email_lower.like(like, escape="\\")))
        with self.eng.connect() as c:
            return [dict(r) for r in c.execute(query).mappings()]

    def revoke_sessions(self, uid: int) -> int:
        with self.eng.begin() as c:
            return c.execute(sessions.delete().where(sessions.c.user_id == uid)).rowcount

    def update_user(self, uid: int, username: str | None = None, email: str | None = None):
        """Raises ValueError('username'|'email') if taken, LookupError if the user is gone."""
        vals = {}
        if username is not None:
            vals.update(username=username, username_lower=username.lower())
        if email is not None:
            vals.update(email=email, email_lower=email.lower())
        if not vals:
            return self.get_user(uid)
        try:
            with self.eng.begin() as c:
                if not c.execute(users.update().where(users.c.id == uid).values(**vals)).rowcount:
                    raise LookupError("user")
                if email is not None:   # a reset link already emailed to the old address stops working
                    c.execute(password_resets.delete().where(password_resets.c.user_id == uid))
        except IntegrityError:
            with self.eng.connect() as c:
                if username is not None and c.execute(sa.select(users.c.id).where(
                        sa.and_(users.c.username_lower == username.lower(), users.c.id != uid))).first():
                    raise ValueError("username")
            raise ValueError("email")
        return self.get_user(uid)

    def delete_user(self, uid: int):
        with self.eng.begin() as c:  # explicit deletes: do not depend on FK cascades being enabled
            voted = [int(r[0]) for r in c.execute(sa.select(layer_votes.c.combo_id).where(layer_votes.c.user_id == uid))]
            c.execute(layer_votes.delete().where(layer_votes.c.user_id == uid))
            self._recount(c, voted)
            c.execute(layer_combos.update().where(layer_combos.c.created_by == uid).values(created_by=None))
            for t in (sessions, password_resets, favorites, perfume_status, saved_searches, history, avatars, reviews,
                      notifications, addresses, wanted, wears):
                c.execute(t.delete().where(t.c.user_id == uid))
            conv = sa.select(conversations.c.id).where(sa.or_(conversations.c.buyer_id == uid, conversations.c.seller_id == uid))
            c.execute(messages.delete().where(messages.c.conversation_id.in_(conv)))
            c.execute(conversations.delete().where(sa.or_(conversations.c.buyer_id == uid, conversations.c.seller_id == uid)))
            mine = sa.select(listings.c.id).where(listings.c.seller_id == uid)
            c.execute(listing_photos.delete().where(listing_photos.c.listing_id.in_(mine)))
            c.execute(listings.delete().where(listings.c.seller_id == uid))
            c.execute(notifications.delete().where(notifications.c.actor_id == uid))
            c.execute(page_views.update().where(page_views.c.user_id == uid).values(user_id=None))
            c.execute(friendships.delete().where(sa.or_(friendships.c.requester_id == uid, friendships.c.addressee_id == uid)))
            c.execute(users.delete().where(users.c.id == uid))

    # ------------------------------------------------------------------ friends
    def _friend_row(self, c, a: int, b: int):
        return c.execute(sa.select(friendships).where(sa.or_(
            sa.and_(friendships.c.requester_id == a, friendships.c.addressee_id == b),
            sa.and_(friendships.c.requester_id == b, friendships.c.addressee_id == a)))).mappings().first()

    def relation(self, me: int, other: int) -> str:
        """self | friends | outgoing (I asked) | incoming (they asked) | none"""
        if me == other:
            return "self"
        with self.eng.connect() as c:
            r = self._friend_row(c, me, other)
        if not r:
            return "none"
        if r["status"] == "accepted":
            return "friends"
        return "outgoing" if r["requester_id"] == me else "incoming"

    def request_friend(self, me: int, other: int) -> str:
        """Send a request, or accept theirs if they already asked. Returns the new relation."""
        now = _now()
        with self.eng.begin() as c:
            r = self._friend_row(c, me, other)
            if not r:
                c.execute(friendships.insert().values(requester_id=me, addressee_id=other, status="pending",
                                                      created_at=now, updated_at=now))
                return "outgoing"
            if r["status"] == "accepted":
                return "friends"
            if r["requester_id"] == other:
                c.execute(friendships.update().where(sa.and_(friendships.c.requester_id == other,
                                                             friendships.c.addressee_id == me)).values(status="accepted", updated_at=now))
                return "friends"
            return "outgoing"

    def remove_friend(self, me: int, other: int) -> None:
        """Unfriend, cancel my request or decline theirs."""
        with self.eng.begin() as c:
            c.execute(friendships.delete().where(sa.or_(
                sa.and_(friendships.c.requester_id == me, friendships.c.addressee_id == other),
                sa.and_(friendships.c.requester_id == other, friendships.c.addressee_id == me))))

    def pending_outgoing(self, me: int) -> int:
        with self.eng.connect() as c:
            return int(c.execute(sa.select(sa.func.count()).select_from(friendships).where(sa.and_(
                friendships.c.requester_id == me, friendships.c.status == "pending"))).scalar() or 0)

    def list_friends(self, me: int) -> dict:
        """{friends, incoming, outgoing}: lists of person rows (id, username, names, avatar_at) + since, newest first."""
        out = {"friends": [], "incoming": [], "outgoing": []}
        with self.eng.connect() as c:
            rows = c.execute(sa.select(friendships).where(sa.or_(
                friendships.c.requester_id == me, friendships.c.addressee_id == me))
                .order_by(friendships.c.updated_at.desc())).mappings().all()
            ids = {r["addressee_id"] if r["requester_id"] == me else r["requester_id"] for r in rows}
            people = {p["id"]: dict(p) for p in c.execute(sa.select(*self.PERSON_COLS).where(users.c.id.in_(ids))).mappings()} if ids else {}
        for r in rows:
            other = r["addressee_id"] if r["requester_id"] == me else r["requester_id"]
            if other not in people:
                continue
            kind = "friends" if r["status"] == "accepted" else ("outgoing" if r["requester_id"] == me else "incoming")
            out[kind].append({**people[other], "since": r["updated_at"]})
        return out

    def friend_ids(self, uid: int) -> list[int]:
        with self.eng.connect() as c:
            rows = c.execute(sa.select(friendships.c.requester_id, friendships.c.addressee_id).where(sa.and_(
                friendships.c.status == "accepted",
                sa.or_(friendships.c.requester_id == uid, friendships.c.addressee_id == uid)))).all()
        return [b if a == uid else a for a, b in rows]

    def friend_count(self, uid: int) -> int:
        with self.eng.connect() as c:
            return int(c.execute(sa.select(sa.func.count()).select_from(friendships).where(sa.and_(
                friendships.c.status == "accepted",
                sa.or_(friendships.c.requester_id == uid, friendships.c.addressee_id == uid)))).scalar() or 0)

    # ------------------------------------------------------------------ sessions
    def create_session(self, uid: int, token_hash: str, ttl: int):
        now = _now()
        with self.eng.begin() as c:
            c.execute(sessions.insert().values(user_id=uid, token_hash=token_hash, created_at=now, last_seen_at=now,
                                               expires_at=now + ttl))
            c.execute(sessions.delete().where(sessions.c.expires_at < now))  # opportunistic cleanup

    def session_user(self, token_hash: str, ttl: int, refresh_after: int = 3600):
        """Resolve a session -> (user dict, refreshed: bool) or (None, False). Sliding expiry."""
        now = _now()
        with self.eng.begin() as c:
            # the session columns are labelled: an unlabelled sessions.id would shadow users.id in the row mapping
            r = c.execute(
                sa.select(sessions.c.id.label("session_id"), sessions.c.expires_at.label("session_expires_at"), users)
                .select_from(sessions.join(users, users.c.id == sessions.c.user_id))
                .where(sessions.c.token_hash == token_hash)).mappings().first()
            if not r:
                return None, False
            if r["session_expires_at"] <= now:
                c.execute(sessions.delete().where(sessions.c.token_hash == token_hash))
                return None, False
            refreshed = False
            if now + ttl - r["session_expires_at"] > refresh_after:
                c.execute(sessions.update().where(sessions.c.id == r["session_id"]).values(expires_at=now + ttl, last_seen_at=now))
                refreshed = True
            user = {k: r[k] for k in users.c.keys()}
        return user, refreshed

    def delete_session(self, token_hash: str):
        with self.eng.begin() as c:
            c.execute(sessions.delete().where(sessions.c.token_hash == token_hash))

    def expire_session_for_test(self, token_hash: str, expires_at: int):
        with self.eng.begin() as c:
            c.execute(sessions.update().where(sessions.c.token_hash == token_hash).values(expires_at=expires_at))

    def session_expiry(self, token_hash: str):
        with self.eng.connect() as c:
            return c.execute(sa.select(sessions.c.expires_at).where(sessions.c.token_hash == token_hash)).scalar()

    # ------------------------------------------------------------------ favorites
    def list_favorites(self, uid: int):
        with self.eng.connect() as c:
            rows = c.execute(
                sa.select(favorites.c.kind, favorites.c.ref).where(favorites.c.user_id == uid)
                .order_by(favorites.c.created_at.desc(), favorites.c.seq.desc())).all()
        return {"perfumes": [int(r[1]) for r in rows if r[0] == "perfume"], "notes": [r[1] for r in rows if r[0] == "note"]}

    def set_favorite(self, uid: int, kind: str, ref: str, liked: bool, created_at: int | None = None):
        with self.eng.begin() as c:
            where = sa.and_(favorites.c.user_id == uid, favorites.c.kind == kind, favorites.c.ref == ref)
            if liked:
                seq = int(c.execute(sa.select(sa.func.coalesce(sa.func.max(favorites.c.seq), 0)).where(
                    favorites.c.user_id == uid)).scalar() or 0) + 1
                stmt = self._insert(favorites).values(user_id=uid, kind=kind, ref=ref,
                                                      created_at=created_at or _now(), seq=seq)
                c.execute(stmt.on_conflict_do_nothing(index_elements=["user_id", "kind", "ref"]))
            else:
                c.execute(favorites.delete().where(where))

    # ------------------------------------------------------------------ wear log
    WEARS_PER_DAY = 20

    def add_wears(self, uid: int, items: list[tuple[int, int]], day: str, layered: bool = False) -> list[dict]:
        """items: [(perfume_id, sprays)]. layered=True links them as worn together. Returns the new rows."""
        now = _now()
        with self.eng.begin() as c:
            n = c.execute(sa.select(sa.func.count()).select_from(wears).where(
                wears.c.user_id == uid, wears.c.day == day)).scalar() or 0
            if n + len(items) > self.WEARS_PER_DAY:
                raise ValueError("too many wears for one day")
            ids = []
            for pid, sprays in items:
                r = c.execute(wears.insert().values(user_id=uid, perfume_id=int(pid), sprays=int(sprays), day=day,
                                                    created_at=now))
                ids.append(int(r.inserted_primary_key[0]))
            if layered and len(ids) > 1:
                c.execute(wears.update().where(wears.c.id.in_(ids)).values(layer_group=ids[0]))
            rows = c.execute(sa.select(wears).where(wears.c.id.in_(ids)).order_by(wears.c.id)).mappings()
            return [dict(r) for r in rows]

    def list_wears(self, uid: int, since_day: str | None = None, limit: int = 500) -> list[dict]:
        q = sa.select(wears).where(wears.c.user_id == uid)
        if since_day:
            q = q.where(wears.c.day >= since_day)
        with self.eng.connect() as c:
            return [dict(r) for r in c.execute(q.order_by(wears.c.day.desc(), wears.c.id.desc()).limit(limit)).mappings()]

    def delete_wear(self, uid: int, wid: int) -> bool:
        """Undo one wear. Its layered partner stays logged on its own."""
        with self.eng.begin() as c:
            r = c.execute(sa.select(wears.c.layer_group).where(wears.c.id == wid, wears.c.user_id == uid)).first()
            if not r:
                return False
            c.execute(wears.delete().where(wears.c.id == wid, wears.c.user_id == uid))
            if r[0] is not None:
                left = c.execute(sa.select(wears.c.id).where(wears.c.layer_group == r[0], wears.c.user_id == uid)).all()
                if len(left) < 2:
                    c.execute(wears.update().where(wears.c.layer_group == r[0], wears.c.user_id == uid).values(layer_group=None))
            return True

    # ------------------------------------------------------------------ perfume status / rating / note
    def get_status(self, uid: int, pid: int):
        with self.eng.connect() as c:
            r = c.execute(sa.select(perfume_status).where(
                sa.and_(perfume_status.c.user_id == uid, perfume_status.c.perfume_id == pid))).mappings().first()
        return dict(r) if r else None

    def list_status(self, uid: int, status: str | None = None):
        q = sa.select(perfume_status).where(perfume_status.c.user_id == uid)
        if status:
            q = q.where(perfume_status.c.status == status)
        with self.eng.connect() as c:
            return [dict(r) for r in c.execute(q.order_by(perfume_status.c.updated_at.desc())).mappings()]

    def put_status(self, uid: int, pid: int, fields: dict):
        """fields: any of status / rating / note (only the given keys change). Empty row -> deleted."""
        with self.eng.begin() as c:
            cur = c.execute(sa.select(perfume_status).where(
                sa.and_(perfume_status.c.user_id == uid, perfume_status.c.perfume_id == pid))).mappings().first()
            row = {"status": None, "rating": None, "note": None}
            if cur:
                row.update({k: cur[k] for k in row})
            row.update(fields)
            if row["status"] is None and row["rating"] is None and not (row["note"] or "").strip():
                c.execute(perfume_status.delete().where(
                    sa.and_(perfume_status.c.user_id == uid, perfume_status.c.perfume_id == pid)))
                return None
            row["note"] = (row["note"] or "").strip() or None
            old_rank = cur["rank_pos"] if cur else None
            row["rank_pos"] = old_rank if row["status"] == "owned" else None   # only owned perfumes are ranked
            stmt = self._insert(perfume_status).values(user_id=uid, perfume_id=pid, updated_at=_now(), **row)
            c.execute(stmt.on_conflict_do_update(
                index_elements=["user_id", "perfume_id"],
                set_={k: stmt.excluded[k] for k in ("status", "rating", "note", "updated_at", "rank_pos")}))
            if old_rank is not None and row["rank_pos"] is None:
                self._close_rank_gap(c, uid, old_rank)
        return {"status": row["status"], "rating": row["rating"], "note": row["note"]}

    @staticmethod
    def _close_rank_gap(c, uid: int, removed: int):
        c.execute(perfume_status.update().where(sa.and_(
            perfume_status.c.user_id == uid, perfume_status.c.rank_pos > removed)).values(
            rank_pos=perfume_status.c.rank_pos - 1))

    # ------------------------------------------------------------------ collection leaderboard
    def set_collection_order(self, uid: int, ids: list[int]) -> list[int]:
        """The ranked part of the collection, best first. Ids that are not owned are ignored; owned perfumes left out
        become unranked. Returns the stored order."""
        with self.eng.begin() as c:
            owned = {int(r[0]) for r in c.execute(sa.select(perfume_status.c.perfume_id).where(sa.and_(
                perfume_status.c.user_id == uid, perfume_status.c.status == "owned")))}
            order, seen = [], set()
            for pid in ids:
                if pid in owned and pid not in seen:
                    seen.add(pid)
                    order.append(pid)
            c.execute(perfume_status.update().where(sa.and_(
                perfume_status.c.user_id == uid, perfume_status.c.rank_pos.isnot(None))).values(rank_pos=None))
            if order:
                stmt = (perfume_status.update().where(sa.and_(
                    perfume_status.c.user_id == uid, perfume_status.c.perfume_id == sa.bindparam("pid")))
                    .values(rank_pos=sa.bindparam("pos")))
                c.execute(stmt, [{"pid": pid, "pos": k + 1} for k, pid in enumerate(order)])
        return order

    def collection_order(self, uid: int) -> list[int]:
        with self.eng.connect() as c:
            return [int(r[0]) for r in c.execute(sa.select(perfume_status.c.perfume_id).where(sa.and_(
                perfume_status.c.user_id == uid, perfume_status.c.status == "owned",
                perfume_status.c.rank_pos.isnot(None))).order_by(perfume_status.c.rank_pos))]

    # ------------------------------------------------------------------ community layering combos
    @staticmethod
    def _pair(a: int, b: int) -> tuple[int, int]:
        return (a, b) if a < b else (b, a)

    def find_combo(self, a: int, b: int):
        a, b = self._pair(a, b)
        with self.eng.connect() as c:
            r = c.execute(self._combo_select().where(sa.and_(
                layer_combos.c.a_id == a, layer_combos.c.b_id == b))).mappings().first()
        return dict(r) if r else None

    def get_combo(self, cid: int):
        with self.eng.connect() as c:
            r = c.execute(self._combo_select().where(layer_combos.c.id == cid)).mappings().first()
        return dict(r) if r else None

    def combos_created_since(self, uid: int, since: int) -> int:
        with self.eng.connect() as c:
            return int(c.execute(sa.select(sa.func.count()).select_from(layer_combos).where(sa.and_(
                layer_combos.c.created_by == uid, layer_combos.c.created_at >= since))).scalar() or 0)

    def create_combo(self, uid: int, a: int, b: int) -> tuple[dict, bool]:
        """(combo, created). An existing pair is returned as is; a new one starts with its author's thumbs up."""
        a, b = self._pair(a, b)
        try:
            with self.eng.begin() as c:
                r = c.execute(layer_combos.insert().values(a_id=a, b_id=b, created_by=uid, created_at=_now(), up=0, down=0))
                cid = int(r.inserted_primary_key[0])
        except IntegrityError:
            return self.find_combo(a, b), False
        self.vote_combo(uid, cid, 1)
        return self.get_combo(cid), True

    def vote_combo(self, uid: int, cid: int, vote: int):
        """vote: +1, -1, or 0 (take the vote back). Counts are recomputed from layer_votes, so they never drift."""
        with self.eng.begin() as c:
            where = sa.and_(layer_votes.c.user_id == uid, layer_votes.c.combo_id == cid)
            if vote == 0:
                c.execute(layer_votes.delete().where(where))
            else:
                stmt = self._insert(layer_votes).values(user_id=uid, combo_id=cid, vote=vote, created_at=_now())
                c.execute(stmt.on_conflict_do_update(index_elements=["user_id", "combo_id"],
                                                     set_={"vote": stmt.excluded.vote, "created_at": stmt.excluded.created_at}))
            self._recount(c, [cid])
        return self.get_combo(cid)

    @staticmethod
    def _recount(c, cids):
        for cid in cids:
            def n(v):
                return sa.select(sa.func.count()).select_from(layer_votes).where(sa.and_(
                    layer_votes.c.combo_id == cid, layer_votes.c.vote == v)).scalar_subquery()
            c.execute(layer_combos.update().where(layer_combos.c.id == cid).values(up=n(1), down=n(-1)))

    @staticmethod
    def _combo_select():
        """Combo rows plus the author's username as `by` (None once the author deleted their account)."""
        return sa.select(layer_combos, users.c.username.label("by")).select_from(
            layer_combos.outerjoin(users, users.c.id == layer_combos.c.created_by))

    def combos_for(self, pid: int, limit: int = 200):
        with self.eng.connect() as c:
            rows = c.execute(self._combo_select().where(sa.or_(layer_combos.c.a_id == pid, layer_combos.c.b_id == pid))
                             .order_by((layer_combos.c.up - layer_combos.c.down).desc(), layer_combos.c.id).limit(limit)).mappings().all()
        return [dict(r) for r in rows]

    def top_combos(self, limit: int = 60, min_up: int = 1):
        with self.eng.connect() as c:
            rows = c.execute(self._combo_select().where(layer_combos.c.up >= min_up)
                             .order_by((layer_combos.c.up - layer_combos.c.down).desc(), layer_combos.c.up.desc(), layer_combos.c.id)
                             .limit(limit)).mappings().all()
        return [dict(r) for r in rows]

    def user_votes(self, uid: int, cids: list[int]) -> dict[int, int]:
        if not cids:
            return {}
        with self.eng.connect() as c:
            return {int(r[0]): int(r[1]) for r in c.execute(sa.select(layer_votes.c.combo_id, layer_votes.c.vote).where(sa.and_(
                layer_votes.c.user_id == uid, layer_votes.c.combo_id.in_(list(cids)))))}

    def delete_combo(self, cid: int) -> bool:
        with self.eng.begin() as c:
            c.execute(layer_votes.delete().where(layer_votes.c.combo_id == cid))
            return c.execute(layer_combos.delete().where(layer_combos.c.id == cid)).rowcount > 0

    # ------------------------------------------------------------------ saved searches
    def list_saved(self, uid: int, kind: str | None = None):
        q = sa.select(saved_searches).where(saved_searches.c.user_id == uid)
        if kind:
            q = q.where(saved_searches.c.kind == kind)
        with self.eng.connect() as c:
            rows = c.execute(q.order_by(saved_searches.c.updated_at.desc(), saved_searches.c.id.desc())).mappings().all()
        return [{**dict(r), "state": json.loads(r["state"])} for r in rows]

    def save_search(self, uid: int, kind: str, name: str, state: dict):
        """Create or overwrite (same name, case-insensitive). Raises OverflowError when over the cap."""
        now = _now()
        with self.eng.begin() as c:
            exists = c.execute(sa.select(saved_searches.c.id).where(sa.and_(
                saved_searches.c.user_id == uid, saved_searches.c.kind == kind,
                saved_searches.c.name_lower == name.lower()))).scalar()
            if exists:
                c.execute(saved_searches.update().where(saved_searches.c.id == exists).values(
                    name=name, state=json.dumps(state), updated_at=now))
                return int(exists)
            n = c.execute(sa.select(sa.func.count()).select_from(saved_searches).where(
                saved_searches.c.user_id == uid)).scalar()
            if n >= SAVED_CAP:
                raise OverflowError("too many saved searches")
            r = c.execute(saved_searches.insert().values(
                user_id=uid, kind=kind, name=name, name_lower=name.lower(), state=json.dumps(state),
                created_at=now, updated_at=now))
            return int(r.inserted_primary_key[0])

    def rename_saved(self, uid: int, sid: int, name: str) -> bool:
        try:
            with self.eng.begin() as c:
                r = c.execute(saved_searches.update().where(sa.and_(
                    saved_searches.c.id == sid, saved_searches.c.user_id == uid)).values(
                    name=name, name_lower=name.lower(), updated_at=_now()))
                return r.rowcount > 0
        except IntegrityError:
            raise ValueError("name taken")

    def delete_saved(self, uid: int, sid: int) -> bool:
        with self.eng.begin() as c:
            r = c.execute(saved_searches.delete().where(sa.and_(
                saved_searches.c.id == sid, saved_searches.c.user_id == uid)))
            return r.rowcount > 0

    # ------------------------------------------------------------------ history
    def add_history(self, uid: int, kind: str, ref: str, label: str, state: dict | None):
        """Append; an identical (kind, ref) as the previous entry only refreshes its timestamp. Cap per user."""
        now = _now()
        with self.eng.begin() as c:
            last = c.execute(sa.select(history.c.id, history.c.kind, history.c.ref).where(history.c.user_id == uid)
                             .order_by(history.c.id.desc()).limit(1)).first()
            if last and last[1] == kind and last[2] == ref:
                c.execute(history.update().where(history.c.id == last[0]).values(created_at=now, label=label))
                return int(last[0])
            r = c.execute(history.insert().values(
                user_id=uid, kind=kind, ref=ref, label=label, created_at=now,
                state=json.dumps(state) if state is not None else None))
            hid = int(r.inserted_primary_key[0])
            cutoff = c.execute(sa.select(history.c.id).where(history.c.user_id == uid)
                               .order_by(history.c.id.desc()).offset(HISTORY_CAP - 1).limit(1)).scalar()
            if cutoff is not None:
                c.execute(history.delete().where(sa.and_(history.c.user_id == uid, history.c.id < cutoff)))
        return hid

    def list_history(self, uid: int, kind: str | None = None, limit: int = HISTORY_CAP):
        q = sa.select(history).where(history.c.user_id == uid)
        if kind:
            q = q.where(history.c.kind == kind)
        with self.eng.connect() as c:
            rows = c.execute(q.order_by(history.c.id.desc()).limit(limit)).mappings().all()
        return [{**dict(r), "state": json.loads(r["state"]) if r["state"] else None} for r in rows]

    def clear_history(self, uid: int):
        with self.eng.begin() as c:
            c.execute(history.delete().where(history.c.user_id == uid))

    def delete_history(self, uid: int, hid: int) -> bool:
        with self.eng.begin() as c:
            r = c.execute(history.delete().where(sa.and_(history.c.id == hid, history.c.user_id == uid)))
            return r.rowcount > 0

    # ------------------------------------------------------------------ legacy import
    def import_favorites(self, uid: int, perfumes: list[int], notes: list[str]):
        now = _now()
        # oldest first so the first entry of the old list ends up newest (matches data/user.json order)
        for pid in reversed(perfumes):
            self.set_favorite(uid, "perfume", str(pid), True, now)
        for slug in reversed(notes):
            self.set_favorite(uid, "note", slug, True, now)

    # ------------------------------------------------------------------ analytics
    def add_view(self, row: dict):
        with self.eng.begin() as c:
            c.execute(page_views.insert().values(**row))

    def prune_views(self, before: int) -> int:
        with self.eng.begin() as c:
            return c.execute(page_views.delete().where(page_views.c.ts < before)).rowcount

    def views_by_path_visitor(self, since: int):
        """[(path, visitor, user_id, views)] since a time: the raw material for top pages / perfumes / sections."""
        with self.eng.connect() as c:
            return c.execute(sa.select(page_views.c.path, page_views.c.visitor, sa.func.max(page_views.c.user_id), sa.func.count())
                             .where(page_views.c.ts >= since).group_by(page_views.c.path, page_views.c.visitor)).all()

    def view_times(self, since: int):
        """[(ts, visitor, user_id)] since a time, for daily charts and visitor counts."""
        with self.eng.connect() as c:
            return c.execute(sa.select(page_views.c.ts, page_views.c.visitor, page_views.c.user_id)
                             .where(page_views.c.ts >= since)).all()

    def visitors_by(self, column: str, since: int):
        """[(value, distinct visitors)] of one column (ref_host, device, browser, tz) since a time."""
        col = page_views.c[column]
        with self.eng.connect() as c:
            return c.execute(sa.select(col, sa.func.count(sa.distinct(page_views.c.visitor))).where(page_views.c.ts >= since)
                             .group_by(col).order_by(sa.func.count(sa.distinct(page_views.c.visitor)).desc())).all()

    def signup_times(self, since: int) -> list[int]:
        with self.eng.connect() as c:
            return [int(r[0]) for r in c.execute(sa.select(users.c.created_at).where(users.c.created_at >= since))]

    def recent_views(self, limit: int = 100, before: int | None = None, user_id: int | None = None):
        q = (sa.select(page_views, users.c.username, users.c.first_name, users.c.last_name, users.c.avatar_at)
             .select_from(page_views.outerjoin(users, users.c.id == page_views.c.user_id)))
        if before is not None:
            q = q.where(page_views.c.id < before)
        if user_id is not None:
            q = q.where(page_views.c.user_id == user_id)
        with self.eng.connect() as c:
            return [dict(r) for r in c.execute(q.order_by(page_views.c.id.desc()).limit(limit)).mappings()]

    def admin_people(self, q: str = "", limit: int = 1000, since: int = 0):
        """Every account with what the owner needs at a glance (never the password hash)."""
        now = _now()

        def cnt(t, *conds):
            return sa.select(sa.func.count()).select_from(t).where(t.c.user_id == users.c.id, *conds).scalar_subquery()

        friends = (sa.select(sa.func.count()).select_from(friendships).where(
            friendships.c.status == "accepted",
            sa.or_(friendships.c.requester_id == users.c.id, friendships.c.addressee_id == users.c.id)).scalar_subquery())
        last_view = sa.select(sa.func.max(page_views.c.ts)).where(page_views.c.user_id == users.c.id).scalar_subquery()
        last_session = sa.select(sa.func.max(sessions.c.last_seen_at)).where(sessions.c.user_id == users.c.id).scalar_subquery()
        query = sa.select(
            users.c.id, users.c.username, users.c.email, users.c.first_name, users.c.last_name, users.c.avatar_at,
            users.c.created_at, users.c.last_login_at,
            last_view.label("last_view"), last_session.label("last_session"),
            cnt(page_views, page_views.c.ts >= since).label("views"),
            cnt(perfume_status, perfume_status.c.status == "owned").label("owned"),
            friends.label("friends"),
            cnt(reviews).label("reviews"),
            cnt(sessions, sessions.c.expires_at > now).label("sessions"),
        ).order_by(users.c.created_at.desc(), users.c.id.desc()).limit(limit)
        match = self._people_match(q)
        if match is not None:
            query = query.where(match)
        with self.eng.connect() as c:
            return [dict(r) for r in c.execute(query).mappings()]

    @staticmethod
    def _people_match(q: str = ""):
        """The admin People search (username, email or full name contains q), or None when there is no search."""
        qn = (q or "").strip().lower()
        if not qn:
            return None
        like = "%" + qn.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_") + "%"
        full = sa.func.lower(sa.func.coalesce(users.c.first_name, "") + " " + sa.func.coalesce(users.c.last_name, ""))
        return sa.or_(users.c.username_lower.like(like, escape="\\"), users.c.email_lower.like(like, escape="\\"),
                      full.like(like, escape="\\"))

    def admin_people_count(self, q: str = "") -> int:
        """How many accounts the admin People search matches (every account when q is empty), with no row limit."""
        query = sa.select(sa.func.count()).select_from(users)
        match = self._people_match(q)
        if match is not None:
            query = query.where(match)
        with self.eng.connect() as c:
            return int(c.execute(query).scalar() or 0)

    # ------------------------------------------------------------------ signature bottles and the friends leaderboard
    def top_bottles(self, uids) -> dict[int, int]:
        """{user id: perfume id} of each user's #1 ranked bottle (only users who have one)."""
        uids = list(uids)
        if not uids:
            return {}
        with self.eng.connect() as c:
            return dict(c.execute(sa.select(perfume_status.c.user_id, perfume_status.c.perfume_id).where(
                perfume_status.c.user_id.in_(uids), perfume_status.c.status == "owned", perfume_status.c.rank_pos == 1)).all())

    def circle_signals(self, uids):
        """Everything a group of people said about perfumes: (statuses, favourite perfume ids, review ratings).
        statuses: [(uid, pid, status, rating, rank_pos)], favourites: [(uid, pid)], reviews: [(uid, pid, rating)]."""
        uids = list(uids)
        if not uids:
            return [], [], []
        with self.eng.connect() as c:
            st = c.execute(sa.select(perfume_status.c.user_id, perfume_status.c.perfume_id, perfume_status.c.status,
                                     perfume_status.c.rating, perfume_status.c.rank_pos)
                           .where(perfume_status.c.user_id.in_(uids))).all()
            fav = c.execute(sa.select(favorites.c.user_id, favorites.c.ref).where(
                favorites.c.user_id.in_(uids), favorites.c.kind == "perfume")).all()
            rev = c.execute(sa.select(reviews.c.user_id, reviews.c.perfume_id, reviews.c.rating).where(reviews.c.user_id.in_(uids))).all()
        favs = [(u, int(r)) for u, r in fav if str(r).isdigit()]
        return [tuple(r) for r in st], favs, [tuple(r) for r in rev]


    # ------------------------------------------------------------------ marketplace: address
    ADDRESS_FIELDS = ("recipient", "phone", "formatted", "building", "unit", "floor", "street", "area", "city", "region",
                      "country", "postal_code", "instructions", "lat", "lng", "place_id")

    def get_address(self, uid: int):
        with self.eng.connect() as c:
            r = c.execute(sa.select(addresses).where(addresses.c.user_id == uid)).mappings().first()
        return dict(r) if r else None

    def put_address(self, uid: int, fields: dict):
        row = {k: fields.get(k) for k in self.ADDRESS_FIELDS}
        with self.eng.begin() as c:
            stmt = self._insert(addresses).values(user_id=uid, updated_at=_now(), **row)
            c.execute(stmt.on_conflict_do_update(index_elements=["user_id"], set_={
                k: stmt.excluded[k] for k in (*self.ADDRESS_FIELDS, "updated_at")}))
        return self.get_address(uid)

    def delete_address(self, uid: int):
        with self.eng.begin() as c:
            c.execute(addresses.delete().where(addresses.c.user_id == uid))

    def has_address(self, uid: int) -> bool:
        with self.eng.connect() as c:
            return c.execute(sa.select(addresses.c.user_id).where(addresses.c.user_id == uid)).first() is not None

    # ------------------------------------------------------------------ marketplace: listings
    LISTING_FIELDS = ("perfume_id", "custom_name", "custom_brand", "status", "ml_total", "ml_left", "price_minor", "currency",
                      "box", "tester", "description", "lat", "lng", "area", "city", "country", "formatted", "review_note")

    def create_listing(self, uid: int, fields: dict) -> dict:
        now = _now()
        with self.eng.begin() as c:
            r = c.execute(listings.insert().values(seller_id=uid, created_at=now, updated_at=now,
                                                   **{k: fields.get(k) for k in self.LISTING_FIELDS}))
            lid = int(r.inserted_primary_key[0])
        return self.get_listing(lid)

    def update_listing(self, lid: int, fields: dict) -> dict | None:
        vals = {k: v for k, v in fields.items() if k in self.LISTING_FIELDS or k == "reviewed_at"}
        with self.eng.begin() as c:
            c.execute(listings.update().where(listings.c.id == lid).values(updated_at=_now(), **vals))
        return self.get_listing(lid)

    def get_listing(self, lid: int):
        with self.eng.connect() as c:
            r = c.execute(sa.select(listings).where(listings.c.id == lid)).mappings().first()
        return dict(r) if r else None

    def remove_listing(self, lid: int):
        """Taken down by the owner: hidden everywhere, photos deleted, the row kept (ids are never reused)."""
        with self.eng.begin() as c:
            c.execute(listing_photos.delete().where(listing_photos.c.listing_id == lid))
            c.execute(listings.update().where(listings.c.id == lid).values(status="removed", updated_at=_now()))

    def delete_listing(self, lid: int):
        with self.eng.begin() as c:
            c.execute(conversations.update().where(conversations.c.listing_id == lid).values(listing_id=None))
            c.execute(listing_photos.delete().where(listing_photos.c.listing_id == lid))
            c.execute(listings.delete().where(listings.c.id == lid))

    def listings_where(self, status: str | tuple | None = "active", seller_id: int | None = None,
                       perfume_ids: list[int] | None = None, limit: int = 5000):
        q = sa.select(listings)
        if status is not None:
            q = q.where(listings.c.status.in_([status] if isinstance(status, str) else list(status)))
        if seller_id is not None:
            q = q.where(listings.c.seller_id == seller_id)
        if perfume_ids is not None:
            q = q.where(listings.c.perfume_id.in_(perfume_ids))
        with self.eng.connect() as c:
            return [dict(r) for r in c.execute(q.order_by(listings.c.created_at.desc(), listings.c.id.desc()).limit(limit)).mappings()]

    def count_listings(self, uid: int, statuses=("active", "pending")) -> int:
        with self.eng.connect() as c:
            return int(c.execute(sa.select(sa.func.count()).select_from(listings).where(
                listings.c.seller_id == uid, listings.c.status.in_(list(statuses)))).scalar() or 0)

    def market_counts(self, perfume_ids: list[int]) -> dict[int, int]:
        """{perfume id: active listings}."""
        if not perfume_ids:
            return {}
        with self.eng.connect() as c:
            return dict(c.execute(sa.select(listings.c.perfume_id, sa.func.count()).where(
                listings.c.status == "active", listings.c.perfume_id.in_(perfume_ids)).group_by(listings.c.perfume_id)).all())

    # photos
    def add_photo(self, lid: int, data: bytes, mime: str) -> int:
        with self.eng.begin() as c:
            r = c.execute(listing_photos.insert().values(listing_id=lid, data=data, mime=mime, created_at=_now()))
            return int(r.inserted_primary_key[0])

    def photo_ids(self, lids: list[int]) -> dict[int, list[int]]:
        out: dict[int, list[int]] = {}
        if not lids:
            return out
        with self.eng.connect() as c:
            for lid, pid in c.execute(sa.select(listing_photos.c.listing_id, listing_photos.c.id)
                                      .where(listing_photos.c.listing_id.in_(lids)).order_by(listing_photos.c.id)):
                out.setdefault(lid, []).append(pid)
        return out

    def get_photo(self, pid: int):
        with self.eng.connect() as c:
            r = c.execute(sa.select(listing_photos).where(listing_photos.c.id == pid)).mappings().first()
        return dict(r) if r else None

    def delete_photo(self, pid: int):
        with self.eng.begin() as c:
            c.execute(listing_photos.delete().where(listing_photos.c.id == pid))

    # ------------------------------------------------------------------ marketplace: messages
    def conversation_for(self, listing_id: int, buyer_id: int, seller_id: int, create: bool = True):
        with self.eng.begin() as c:
            r = c.execute(sa.select(conversations).where(conversations.c.listing_id == listing_id,
                                                          conversations.c.buyer_id == buyer_id)).mappings().first()
            if r or not create:
                return dict(r) if r else None
            now = _now()
            try:
                c.execute(conversations.insert().values(listing_id=listing_id, buyer_id=buyer_id, seller_id=seller_id,
                                                        created_at=now, last_at=now, buyer_read_id=0, seller_read_id=0))
            except IntegrityError:
                pass
        return self.conversation_for(listing_id, buyer_id, seller_id, create=False)

    def get_conversation(self, cid: int):
        with self.eng.connect() as c:
            r = c.execute(sa.select(conversations).where(conversations.c.id == cid)).mappings().first()
        return dict(r) if r else None

    def add_message(self, cid: int, sender: int, body: str) -> dict:
        now = _now()
        with self.eng.begin() as c:
            r = c.execute(messages.insert().values(conversation_id=cid, sender_id=sender, body=body, created_at=now))
            mid = int(r.inserted_primary_key[0])
            conv = c.execute(sa.select(conversations.c.buyer_id).where(conversations.c.id == cid)).scalar()
            side = conversations.c.buyer_read_id if conv == sender else conversations.c.seller_read_id
            c.execute(conversations.update().where(conversations.c.id == cid).values({"last_at": now, side.name: mid}))
        return {"id": mid, "conversation_id": cid, "sender_id": sender, "body": body, "created_at": now}

    def list_messages(self, cid: int, after: int = 0, limit: int = 200):
        with self.eng.connect() as c:
            rows = c.execute(sa.select(messages).where(messages.c.conversation_id == cid, messages.c.id > after)
                             .order_by(messages.c.id.desc()).limit(limit)).mappings().all()
        return [dict(r) for r in reversed(rows)]

    def mark_conversation_read(self, cid: int, uid: int):
        with self.eng.begin() as c:
            conv = c.execute(sa.select(conversations).where(conversations.c.id == cid)).mappings().first()
            if not conv:
                return
            last = c.execute(sa.select(sa.func.max(messages.c.id)).where(messages.c.conversation_id == cid)).scalar() or 0
            col = "buyer_read_id" if conv["buyer_id"] == uid else "seller_read_id"
            c.execute(conversations.update().where(conversations.c.id == cid).values({col: last}))

    def my_conversations(self, uid: int, limit: int = 100):
        """Conversations I'm in, newest first, each with its last message and my unread count."""
        with self.eng.connect() as c:
            convs = [dict(r) for r in c.execute(sa.select(conversations).where(sa.or_(
                conversations.c.buyer_id == uid, conversations.c.seller_id == uid)).order_by(conversations.c.last_at.desc()).limit(limit)).mappings()]
            for cv in convs:
                read = cv["buyer_read_id"] if cv["buyer_id"] == uid else cv["seller_read_id"]
                last = c.execute(sa.select(messages).where(messages.c.conversation_id == cv["id"])
                                 .order_by(messages.c.id.desc()).limit(1)).mappings().first()
                cv["last"] = dict(last) if last else None
                cv["unread"] = int(c.execute(sa.select(sa.func.count()).select_from(messages).where(
                    messages.c.conversation_id == cv["id"], messages.c.id > read, messages.c.sender_id != uid)).scalar() or 0)
        return convs

    def unread_messages(self, uid: int) -> int:
        """Unread messages across all my conversations."""
        with self.eng.connect() as c:
            b = sa.select(sa.func.count()).select_from(messages.join(conversations, conversations.c.id == messages.c.conversation_id)).where(
                messages.c.sender_id != uid,
                sa.or_(sa.and_(conversations.c.buyer_id == uid, messages.c.id > conversations.c.buyer_read_id),
                       sa.and_(conversations.c.seller_id == uid, messages.c.id > conversations.c.seller_read_id)))
            return int(c.execute(b).scalar() or 0)

    def messages_sent_since(self, uid: int, since: int) -> int:
        with self.eng.connect() as c:
            return int(c.execute(sa.select(sa.func.count()).select_from(messages).where(
                messages.c.sender_id == uid, messages.c.created_at >= since)).scalar() or 0)

    # ------------------------------------------------------------------ marketplace: wanted
    WANTED_FIELDS = ("perfume_id", "max_price_minor", "currency", "min_ml", "lat", "lng", "radius_km", "area", "note")

    def create_wanted(self, uid: int, fields: dict) -> dict:
        with self.eng.begin() as c:
            r = c.execute(wanted.insert().values(user_id=uid, status="active", created_at=_now(),
                                                 **{k: fields.get(k) for k in self.WANTED_FIELDS}))
            wid = int(r.inserted_primary_key[0])
        return self.get_wanted(wid)

    def get_wanted(self, wid: int):
        with self.eng.connect() as c:
            r = c.execute(sa.select(wanted).where(wanted.c.id == wid)).mappings().first()
        return dict(r) if r else None

    def close_wanted(self, wid: int):
        with self.eng.begin() as c:
            c.execute(wanted.update().where(wanted.c.id == wid).values(status="closed"))

    def wanted_where(self, user_id: int | None = None, perfume_id: int | None = None, status: str | None = "active"):
        q = sa.select(wanted)
        if user_id is not None:
            q = q.where(wanted.c.user_id == user_id)
        if perfume_id is not None:
            q = q.where(wanted.c.perfume_id == perfume_id)
        if status is not None:
            q = q.where(wanted.c.status == status)
        with self.eng.connect() as c:
            return [dict(r) for r in c.execute(q.order_by(wanted.c.created_at.desc())).mappings()]

    def wanted_counts(self, perfume_ids: list[int]) -> dict[int, int]:
        if not perfume_ids:
            return {}
        with self.eng.connect() as c:
            return dict(c.execute(sa.select(wanted.c.perfume_id, sa.func.count()).where(
                wanted.c.status == "active", wanted.c.perfume_id.in_(perfume_ids)).group_by(wanted.c.perfume_id)).all())
