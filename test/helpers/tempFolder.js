// A fresh scratch folder for tests that build or scan files: every folder is created inside a per-process
// folder under one shared root in the system temp directory, and when the test process exits it removes its
// own folder, so repeated runs leave nothing behind. Once the root is empty it goes too; if another test
// process still owns its folder there (node --test runs files in parallel), that process removes the root
// on its own exit.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const root = path.join(os.tmpdir(), 'fui-test')
fs.mkdirSync(root, { recursive: true })
const ours = fs.mkdtempSync(path.join(root, 'run-'))

export function tempFolder(prefix) {
  return fs.mkdtempSync(path.join(ours, prefix))
}

process.on('exit', () => {
  fs.rmSync(ours, { recursive: true, force: true })
  try { fs.rmdirSync(root) } catch { /* another test process still has its folder under the root */ }
})
