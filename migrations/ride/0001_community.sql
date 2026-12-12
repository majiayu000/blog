-- Dedicated RIDE_DB. UTC epoch milliseconds, with Beijing calendar boundaries computed by the API.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS riders (
  id TEXT PRIMARY KEY,
  session_hash TEXT UNIQUE NOT NULL,
  nickname TEXT NOT NULL,
  created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS tracks (
  id TEXT PRIMARY KEY,
  owner TEXT REFERENCES riders(id),
  title TEXT NOT NULL,
  theme TEXT NOT NULL,
  points TEXT,
  fingerprint TEXT,
  parent TEXT REFERENCES tracks(id),
  visibility TEXT NOT NULL CHECK (visibility IN ('public','link','removed','hidden')),
  created INTEGER NOT NULL,
  version INTEGER NOT NULL DEFAULT 1
);
CREATE UNIQUE INDEX IF NOT EXISTS track_content ON tracks(owner, fingerprint)
  WHERE visibility IN ('public','link');
CREATE INDEX IF NOT EXISTS track_feed ON tracks(visibility, created DESC);
CREATE INDEX IF NOT EXISTS track_owner ON tracks(owner, created DESC);

-- Official geometry is defined once in the shared engine. There are no demo accounts or synthetic votes.
INSERT OR IGNORE INTO tracks(id,title,theme,visibility,created) VALUES
 ('summit','云岭断崖','alpine','public',0),
 ('island','海岛过山车','island','public',0),
 ('sky','云海大回环','alpine','public',0),
 ('amber','橘子海快线','sunset','public',0),
 ('star','星夜双环','night','public',0),
 ('moss','薄荷森林','forest','public',0),
 ('blue','冰川来信','snow','public',0),
 ('sand','赤岩峡谷','desert','public',0),
 ('sea','海风邮局','coast','public',0),
 ('plum','樱色山岚','bloom','public',0);

CREATE TABLE IF NOT EXISTS rider_tracks (
  rider TEXT NOT NULL REFERENCES riders(id),
  track TEXT NOT NULL REFERENCES tracks(id),
  liked INTEGER NOT NULL DEFAULT 0 CHECK(liked IN (0,1)),
  rides INTEGER NOT NULL DEFAULT 0,
  last_finish INTEGER,
  updated INTEGER NOT NULL,
  PRIMARY KEY (rider,track)
);
CREATE INDEX IF NOT EXISTS track_totals ON rider_tracks(track,liked,last_finish);
CREATE TABLE IF NOT EXISTS attempts (
  id TEXT PRIMARY KEY,
  rider TEXT NOT NULL REFERENCES riders(id),
  track TEXT REFERENCES tracks(id),
  mode TEXT NOT NULL CHECK(mode IN ('free','photo','fix')),
  puzzle TEXT,
  height INTEGER,
  duration INTEGER NOT NULL,
  started INTEGER NOT NULL,
  receipt TEXT,
  score INTEGER,
  finished INTEGER
);
CREATE INDEX IF NOT EXISTS attempts_time ON attempts(started);
CREATE INDEX IF NOT EXISTS attempts_rider ON attempts(rider,started);
CREATE TABLE IF NOT EXISTS records (
  section TEXT NOT NULL,
  rider TEXT NOT NULL REFERENCES riders(id),
  score INTEGER NOT NULL,
  at INTEGER NOT NULL,
  PRIMARY KEY (section,rider)
);
CREATE INDEX IF NOT EXISTS record_rank ON records(section,score DESC,at);
CREATE TABLE IF NOT EXISTS reports (
  track TEXT NOT NULL REFERENCES tracks(id),
  rider TEXT NOT NULL REFERENCES riders(id),
  reason TEXT NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY(track,rider)
);
CREATE TABLE IF NOT EXISTS ride_limits (
  bucket TEXT PRIMARY KEY,
  expires INTEGER NOT NULL,
  used INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS limit_expiry ON ride_limits(expires);
