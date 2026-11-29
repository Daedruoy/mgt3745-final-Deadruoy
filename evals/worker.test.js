// evals/worker.test.js
// The code eval. Run with:   API=https://mgt3745-hw4.<you>.workers.dev npm test
// Each test names the EARS row it checks.
import { test } from "node:test";
import assert from "node:assert/strict";

const API = process.env.API;
if (!API) throw new Error("Set API to your deployed Worker URL: API=https://... npm test");

test("EARS: THE SYSTEM SHALL return all entries in creation order (GET /entries is 200 + array)", async () => {
  const res = await fetch(API + "/entries");
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(Array.isArray(body));
  for (let i = 1; i < body.length; i++) assert.ok(body[i].id > body[i - 1].id, "ids ascending");
});

test("EARS: IF a required field is missing, THEN THE SYSTEM SHALL reject it and name which (POST with only chairName is 400)", async () => {
  const res = await fetch(API + "/entries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chairName: "eval-test" }),
  });
  assert.equal(res.status, 400);
  const reason = await res.text();
  assert.ok(reason.length > 0, "400 carries a reason");
  assert.ok(reason.includes("chair position"), "names the specific missing field");
});

test("EARS: WHEN a valid entry is submitted, THE SYSTEM SHALL store it with a timestamp (POST then GET shows it)", async () => {
  const marker = "eval-" + Date.now();
  const post = await fetch(API + "/entries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chairName: "Eval Tester",
      chairPosition: "Eval",
      initiative: "general",
      updateTitle: marker,
      eventDate: "2026-12-31",
      updateType: "event",
      startTime: "18:00",
      location: "Student Center",
    }),
  });
  assert.equal(post.status, 201);
  const created = await post.json();
  assert.ok(created.id, "response includes a server-assigned id");
  assert.ok(created.created_at, "response includes a server-assigned timestamp");

  const list = await (await fetch(API + "/entries")).json();
  assert.ok(list.some(e => e.update_title === marker), "posted entry appears in GET");
});

// F-07: chair marks their own update as completed.
test("EARS: WHEN a chair marks their own update as completed, THE SYSTEM SHALL update its status and persist the change (PATCH then GET reflects it)", async () => {
  const marker = "eval-status-" + Date.now();
  const post = await fetch(API + "/entries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chairName: "Eval Owner",
      chairPosition: "Eval",
      initiative: "general",
      updateTitle: marker,
      eventDate: "2026-12-31",
      updateType: "event",
      startTime: "18:00",
      location: "Student Center",
    }),
  });
  const created = await post.json();

  const patch = await fetch(`${API}/entries/${created.id}/status`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: "completed", chairName: "Eval Owner" }),
  });
  assert.equal(patch.status, 200);
  const patched = await patch.json();
  assert.equal(patched.status, "completed");

  const list = await (await fetch(API + "/entries")).json();
  const found = list.find(e => e.id === created.id);
  assert.equal(found.status, "completed", "status change persisted and is visible on GET");
});

// F-07: reject a chair who did not submit the update.
test("EARS: IF a chair attempts to mark an update as completed that they did not submit, THEN THE SYSTEM SHALL reject the request (mismatched chairName is 403)", async () => {
  const marker = "eval-ownership-" + Date.now();
  const post = await fetch(API + "/entries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chairName: "Real Owner",
      chairPosition: "Eval",
      initiative: "general",
      updateTitle: marker,
      eventDate: "2026-12-31",
      updateType: "event",
      startTime: "18:00",
      location: "Student Center",
    }),
  });
  const created = await post.json();

  const patch = await fetch(`${API}/entries/${created.id}/status`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: "completed", chairName: "Someone Else" }),
  });
  assert.equal(patch.status, 403);
  const reason = await patch.text();
  assert.ok(reason.length > 0, "403 carries a reason");
});

// F-07: the new endpoint validates its status value.
test("EARS: IF the status value is not 'pending' or 'completed', THEN THE SYSTEM SHALL reject it (invalid status is 400)", async () => {
  const marker = "eval-badstatus-" + Date.now();
  const post = await fetch(API + "/entries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chairName: "Eval Owner",
      chairPosition: "Eval",
      initiative: "general",
      updateTitle: marker,
      eventDate: "2026-12-31",
      updateType: "event",
      startTime: "18:00",
      location: "Student Center",
    }),
  });
  const created = await post.json();

  const patch = await fetch(`${API}/entries/${created.id}/status`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: "done", chairName: "Eval Owner" }),
  });
  assert.equal(patch.status, 400);
});

// ---------------------------------------------------------------------------
// F-06: complete-details check. Written before any F-06 code (docs/DDR-006.md).
// The 400 messages must name the field using the labels in requiredExtras
// below. These labels are the contract between these tests and the Worker.
// Response fields come back in snake_case, like the existing columns.
// ---------------------------------------------------------------------------
const requiredExtras = {
  event: [["startTime", "start time"], ["location", "location"]],
  dues: [["amount", "amount"], ["paymentMethod", "payment method"]],
  attire: [["attireDetails", "attire details"]],
};
const extraValues = {
  startTime: "18:00",
  location: "Student Center",
  amount: "$50",
  paymentMethod: "Zelle to the treasurer",
  attireDetails: "Black slacks and a white shirt",
};
const snakeCase = {
  startTime: "start_time",
  location: "location",
  amount: "amount",
  paymentMethod: "payment_method",
  attireDetails: "attire_details",
};

let markerCount = 0;
const marker = tag => `eval-f06-${tag}-${Date.now()}-${markerCount++}`;

// A complete body for one update type, built from the table above.
function completeBody(updateType, tag) {
  const body = {
    chairName: "Eval F06",
    chairPosition: "Eval",
    initiative: "general",
    updateTitle: marker(tag),
    eventDate: "2026-12-31",
    updateType,
  };
  for (const [key] of requiredExtras[updateType]) body[key] = extraValues[key];
  return body;
}

function postEntry(body) {
  return fetch(API + "/entries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

// A rejected submission must be a 400 that names the field, and must store nothing.
async function assertRejected(body, fieldLabel) {
  const res = await postEntry(body);
  assert.equal(res.status, 400);
  const reason = (await res.text()).toLowerCase();
  assert.ok(reason.includes(fieldLabel), `400 names "${fieldLabel}", got: ${reason}`);
  const list = await (await fetch(API + "/entries")).json();
  assert.ok(!list.some(e => e.update_title === body.updateTitle), "a rejected submission stores nothing");
}

test("F-06-2: IF a submission has no update type, THEN THE SYSTEM SHALL reject it with a 400 naming the update type", async () => {
  const body = completeBody("event", "notype");
  delete body.updateType;
  await assertRejected(body, "update type");
});

for (const [updateType, fields] of Object.entries(requiredExtras)) {
  for (const [key, label] of fields) {
    test(`F-06-2: IF a ${updateType} update lacks ${key}, THEN THE SYSTEM SHALL reject it with a 400 naming ${label}`, async () => {
      const body = completeBody(updateType, `missing-${key}`);
      delete body[key];
      await assertRejected(body, label);
    });

    test(`F-06-2: IF a ${updateType} update has ${key} that is only spaces, THEN THE SYSTEM SHALL reject it with a 400 naming ${label}`, async () => {
      const body = completeBody(updateType, `blank-${key}`);
      body[key] = "   ";
      await assertRejected(body, label);
    });
  }
}

test("F-06-3: IF the update type is not event, dues, or attire, THEN THE SYSTEM SHALL reject it with a 400 naming the update type", async () => {
  const body = completeBody("event", "badtype");
  body.updateType = "meeting";
  await assertRejected(body, "update type");
});

for (const badDate of ["2026-02-30", "2026-13-01", "12/31/2026"]) {
  test(`F-06-4: IF the event date is ${badDate}, THEN THE SYSTEM SHALL reject it with a 400 naming the event date`, async () => {
    const body = completeBody("event", "baddate");
    body.eventDate = badDate;
    await assertRejected(body, "event date");
  });
}

for (const updateType of Object.keys(requiredExtras)) {
  test(`F-06-6: WHEN a complete ${updateType} update is submitted, THE SYSTEM SHALL store it with its type and extra fields`, async () => {
    const body = completeBody(updateType, "complete");
    const res = await postEntry(body);
    assert.equal(res.status, 201);
    const created = await res.json();
    assert.equal(created.update_type, updateType);
    for (const [key] of requiredExtras[updateType]) {
      assert.equal(created[snakeCase[key]], extraValues[key], `response carries ${snakeCase[key]}`);
    }

    const list = await (await fetch(API + "/entries")).json();
    const found = list.find(e => e.id === created.id);
    assert.ok(found, "the entry appears in GET");
    assert.equal(found.update_type, updateType);
    for (const [key] of requiredExtras[updateType]) {
      assert.equal(found[snakeCase[key]], extraValues[key], `GET carries ${snakeCase[key]}`);
    }
  });
}

// Needs evals/fixtures/legacy-entry.sql loaded into the database first
// (context/EVALS.md). The API cannot create an untyped row once F-06 exists.
test("F-06-7: WHERE an entry was stored before F-06, THE SYSTEM SHALL list it without a type or extra fields and not reject it", async () => {
  const res = await fetch(API + "/entries");
  assert.equal(res.status, 200);
  const legacy = (await res.json()).find(e => e.update_title === "legacy-fixture");
  assert.ok(legacy, "legacy fixture row is missing: load evals/fixtures/legacy-entry.sql into the local database first");
  assert.equal(legacy.update_type, null);
  for (const column of Object.values(snakeCase)) {
    assert.equal(legacy[column], null, `${column} is null on a pre-F-06 entry`);
  }
});