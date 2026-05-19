#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function printUsage() {
  console.log('Usage: interactive-learning add [target-directory]');
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyRecursive(sourcePath, targetPath) {
  const stat = fs.statSync(sourcePath);
  if (stat.isDirectory()) {
    ensureDir(targetPath);
    for (const entry of fs.readdirSync(sourcePath)) {
      copyRecursive(path.join(sourcePath, entry), path.join(targetPath, entry));
    }
    return;
  }
  ensureDir(path.dirname(targetPath));
  fs.copyFileSync(sourcePath, targetPath);
}

function main() {
  const [, , command, targetArg] = process.argv;

  if (!command || command === '--help' || command === '-h') {
    printUsage();
    process.exit(command ? 0 : 1);
  }

  if (command !== 'add') {
    console.error(`Unsupported command: ${command}`);
    printUsage();
    process.exit(1);
  }

  const workingDir = process.cwd();
  const targetRoot = path.resolve(workingDir, targetArg || '.');
  const skillRoot = path.resolve(targetRoot, '.agents', 'skills', 'interactive-learning');
  const packageRoot = path.resolve(__dirname, '..');
  const entriesToCopy = ['SKILL.md', 'references', 'scripts'];

  ensureDir(skillRoot);

  for (const entry of entriesToCopy) {
    copyRecursive(path.join(packageRoot, entry), path.join(skillRoot, entry));
  }

  console.log(`Installed interactive-learning skill to ${skillRoot}`);
}

main();
