-- This is an empty migration.CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE EXTENSION IF NOT EXISTS btree_gist;
ALTER TABLE "Reservation"
  ADD CONSTRAINT no_double_booking
  EXCLUDE USING gist (
    "tableId" WITH =,
    tsrange("startTime", "endTime") WITH &&
  )
  WHERE (status IN ('BOOKED', 'SEATED'));