// A fresh scratch folder for tests that build or scan files: every folder is created inside a per-process
// folder under one root in the system temp directory, and when the test process exits it removes its own
// folder, so repeated runs leave nothing behind. On Unix the temp directory is shared by every user, so the
// root carries the user id: a root another user made with the usual umask could not be written to. The root
// itself stays: another test process may be creating its folder under it.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const rootName = process.geteuid ? `fui-test-${process.geteuid()}` : 'fui-test'
const root = path.join(os.tmpdir(), rootName)
fs.mkdirSync(root, { recursive: true })
const ours = fs.mkdtempSync(path.join(root, 'run-'))

export function tempFolder(prefix) {
  return fs.mkdtempSync(path.join(ours, prefix))
}

process.on('exit', () => {
  fs.rmSync(ours, { recursive: true, force: true })
})
