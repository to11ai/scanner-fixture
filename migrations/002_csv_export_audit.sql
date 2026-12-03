CREATE TABLE csv_export_audit (
  id bigserial PRIMARY KEY,
  requested_by text NOT NULL,
  rows integer NOT NULL,
  at timestamptz NOT NULL DEFAULT now()
);
