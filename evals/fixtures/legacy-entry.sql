DELETE FROM entries WHERE update_title = 'legacy-fixture';
INSERT INTO entries (chair_name, chair_position, initiative, update_title, event_date)
VALUES ('Legacy Fixture', 'Eval', 'general', 'legacy-fixture', '2026-12-31');