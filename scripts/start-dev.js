#!/usr/bin/env node
const { exec, spawn } = require('child_process');

function parsePidsFromNetstat(output, ports) {
  const lines = output.split(/\r?\n/);
  const pids = new Set();
  for (const line of lines) {
    for (const port of ports) {
      // match :3000 or :3000\s
      if (line.includes(`:${port}`)) {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (/^\d+$/.test(pid)) pids.add(pid);
      }
    }
  }
  return Array.from(pids);
}

function killPid(pid) {
  return new Promise((resolve) => {
    if (process.platform === 'win32') {
      exec(`taskkill /PID ${pid} /F`, (err) => resolve(!err));
    } else {
      try {
        process.kill(pid, 'SIGKILL');
        resolve(true);
      } catch {
        resolve(false);
      }
    }
  });
}

function findAndKill(ports) {
  return new Promise((resolve) => {
    exec('netstat -ano', async (err, stdout) => {
      if (err) return resolve([]);
      const pids = parsePidsFromNetstat(stdout, ports);
      const results = [];
      for (const pid of pids) {
        // don't try to kill current process
        if (String(process.pid) === String(pid)) continue;
        // attempt to kill
        // eslint-disable-next-line no-await-in-loop
        const ok = await killPid(pid);
        results.push({ pid, killed: ok });
      }
      resolve(results);
    });
  });
}

(async () => {
  const preferredPort = 3000;
  const fallbackPort = 3001;
  console.log('Cleaning ports', preferredPort, fallbackPort);
  await findAndKill([preferredPort, fallbackPort]);

  // Start Next on preferred port; if it fails try fallback
  function start(port) {
    console.log('Starting Next dev on port', port);
    const child = spawn('npx', ['next', 'dev', '-p', String(port)], { stdio: 'inherit', shell: true });
    child.on('exit', (code) => process.exit(code));
    child.on('error', (err) => {
      console.error('Failed to start next:', err);
      process.exit(1);
    });
    return child;
  }

  let child = start(preferredPort);
  child.on('error', async () => {
    console.log('Retrying on fallback port', fallbackPort);
    await findAndKill([fallbackPort]);
    start(fallbackPort);
  });
})();
