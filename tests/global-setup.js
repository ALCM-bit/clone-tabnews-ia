import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

const STARTUP_TIMEOUT = 30_000;

// Executa o binário do Next diretamente, sem npm/npx no meio, para que o sinal
// de encerramento chegue ao próprio servidor.
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

export default async function setup(project) {
  // O servidor roda em modo produção, em que o Next não lê o .env.development.
  // Carrega aqui as credenciais do banco local; o processo do servidor as
  // herda, e variáveis de ambiente têm prioridade sobre os arquivos .env.
  process.loadEnvFile(".env.development");

  // Uma porta livre evita conflito com um `npm run dev` aberto na 3000.
  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;

  const server = spawn(
    process.execPath,
    [nextBin, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      // O Vitest define NODE_ENV=test, mas o servidor deve rodar em produção.
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "ignore", "inherit"],
    },
  );

  try {
    await waitUntilReady(server, baseUrl);
  } catch (error) {
    await stop(server);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => stop(server);
}

async function getFreePort() {
  const probe = createServer().listen(0, "127.0.0.1");
  await once(probe, "listening");
  const { port } = probe.address();
  probe.close();
  await once(probe, "close");
  return port;
}

async function waitUntilReady(server, baseUrl) {
  const deadline = Date.now() + STARTUP_TIMEOUT;

  while (Date.now() < deadline) {
    if (hasExited(server)) {
      throw new Error("O servidor do Next.js encerrou antes de ficar pronto.");
    }

    try {
      // Qualquer resposta HTTP serve: quem avalia o status são os testes.
      await fetch(baseUrl, { signal: AbortSignal.timeout(1_000) });
      return;
    } catch {
      await sleep(100);
    }
  }

  throw new Error(
    `O servidor do Next.js não respondeu em ${STARTUP_TIMEOUT / 1000}s.`,
  );
}

async function stop(server) {
  if (hasExited(server)) return;

  const exited = once(server, "exit");
  server.kill();
  await exited;
}

function hasExited(server) {
  return server.exitCode !== null || server.signalCode !== null;
}
