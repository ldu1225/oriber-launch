// 최소 확인: 가짜 프로젝트에서 새는 키·커밋된 .env·열린 규칙을 잡고, 등록 링크가 맞게 나오는지
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const dir = mkdtempSync(join(tmpdir(), 'oriber-launch-'))
mkdirSync(join(dir, 'src'))
writeFileSync(join(dir, '.env'), `OPENAI=sk-proj-${'a'.repeat(40)}\n`)
writeFileSync(join(dir, 'src/a.js'), `const k = "AIza${'B'.repeat(35)}"\n`)
writeFileSync(join(dir, 'firestore.rules'), 'match /{d=**} { allow read, write: if true; }')
execFileSync('git', ['init', '-q'], { cwd: dir })
execFileSync('git', ['add', '.env'], { cwd: dir })

const call = (id, name, args) => JSON.stringify({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } })
const input = [
  JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }),
  call(2, 'launch_check', { path: dir }),
  call(3, 'oriber_link', { kind: 'web', link: 'https://example.com', name: '테스트', promo: true }),
  call(4, 'oriber_link', { kind: 'web', link: 'javascript:alert(1)' }),
].join('\n')
const out = spawnSync('node', [new URL('./index.mjs', import.meta.url).pathname], { input, encoding: 'utf8' }).stdout
const res = Object.fromEntries(out.trim().split('\n').map((l) => JSON.parse(l)).map((m) => [m.id, m.result]))

assert.equal(res[1].serverInfo.name, 'oriber-launch')
const check = res[2].content[0].text
assert.match(check, /OpenAI API 키/)
assert.match(check, /Google API 키/)
assert.match(check, /git에 커밋/)
assert.match(check, /if true/)
assert.ok(!check.includes('a'.repeat(40)), '키 값 전체를 보여 주지 않는다')
assert.match(res[3].content[0].text, /kind=web&link=https%3A%2F%2Fexample\.com.*promo=1/)
assert.equal(res[4].isError, true, 'https가 아닌 링크는 거절')
console.log('ok')
