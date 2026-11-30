import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("旧扣的请求与实际脱开隔开，临时网可挂另一个锚。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.ok(records.events[1].at<records.events[4].at);
  assert.deepEqual(records.temporary[0].anchors,["Z","Q"]);
  assert.equal(records.events[0].offsetId,records.events[3].offsetId);
});
