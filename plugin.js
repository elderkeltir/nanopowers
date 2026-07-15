import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const pluginDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = normalizePath("C:/Users/aburs/source/repos/HuRenderer");
const skillsDir = path.join(pluginDir, "skills");
const bootstrapPath = path.join(pluginDir, "bootstrap.md");
const nanopowersMarker = "<NANOPOWERS_BOOTSTRAP>";
const superpowersMarker = "<EXTREMELY_IMPORTANT>";
const orderWarningMarker = "<NANOPOWERS_ORDER_WARNING>";
const guardSkill = "nanopowers-mode-guard";

const fallbackSuperpowersSkills = new Set([
  "brainstorming",
  "dispatching-parallel-agents",
  "executing-plans",
  "finishing-a-development-branch",
  "receiving-code-review",
  "requesting-code-review",
  "subagent-driven-development",
  "systematic-debugging",
  "test-driven-development",
  "using-git-worktrees",
  "using-superpowers",
  "verification-before-completion",
  "writing-plans",
  "writing-skills",
]);

const superpowersSkills = new Set(fallbackSuperpowersSkills);
const sessionModes = new Map();
let bootstrapCache;
let superpowersInitializedFirst = false;

function normalizePath(value) {
  if (!value || typeof value !== "string") {
    return null;
  }

  return path.resolve(value).toLowerCase();
}

function isInsideHuRenderer(directory) {
  const candidate = normalizePath(directory);
  if (!candidate) {
    return false;
  }

  const relative = path.relative(projectRoot, candidate);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

function getBootstrap() {
  if (bootstrapCache !== undefined) {
    return bootstrapCache;
  }

  try {
    const content = fs.readFileSync(bootstrapPath, "utf8").trim();
    bootstrapCache = content.includes(nanopowersMarker) ? content : null;
  } catch {
    bootstrapCache = null;
  }

  return bootstrapCache;
}

function isSuperpowersBootstrap(part) {
  return (
    part?.type === "text" &&
    part.text?.startsWith(superpowersMarker) &&
    part.text.includes("You have superpowers.")
  );
}

function isNanopowersBootstrap(part) {
  return part?.type === "text" && part.text?.startsWith(nanopowersMarker);
}

function selectorFromText(text) {
  if (!text || typeof text !== "string") {
    return undefined;
  }

  const pattern =
    /\b(?:use|using|with|switch(?:ing)?(?:\s+to)?|select(?:ing)?)\s+(nanopowers|superpowers)\b|\b(nanopowers|superpowers)\s+mode\b/gi;
  let selected;

  for (const match of text.matchAll(pattern)) {
    selected = (match[1] || match[2]).toLowerCase();
  }

  return selected;
}

function selectorFromParts(parts) {
  let selected;

  for (const part of parts || []) {
    if (part.type !== "text" || isSuperpowersBootstrap(part) || isNanopowersBootstrap(part)) {
      continue;
    }

    selected = selectorFromText(part.text) || selected;
  }

  return selected;
}

function selectorFromMessages(messages) {
  let selected;

  for (const message of messages || []) {
    if (message.info?.role !== "user") {
      continue;
    }

    selected = selectorFromParts(message.parts) || selected;
  }

  return selected;
}

function messageSessionID(messages) {
  for (const message of messages || []) {
    if (message.info?.sessionID) {
      return message.info.sessionID;
    }

    const part = message.parts?.find((candidate) => candidate.sessionID);
    if (part?.sessionID) {
      return part.sessionID;
    }
  }

  return undefined;
}

function isSuperpowersSkillsPath(candidate) {
  return (
    path.basename(candidate).toLowerCase() === "skills" &&
    path.basename(path.dirname(candidate)).toLowerCase() === "superpowers"
  );
}

function discoverSuperpowersSkills(candidate) {
  try {
    for (const entry of fs.readdirSync(candidate, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        continue;
      }

      const skillPath = path.join(candidate, entry.name, "SKILL.md");
      if (!fs.existsSync(skillPath)) {
        continue;
      }

      const content = fs.readFileSync(skillPath, "utf8");
      const name = content.match(/^name:\s*([a-z0-9-]+)\s*$/m)?.[1];
      if (name) {
        superpowersSkills.add(name);
      }
    }
  } catch {
    // The fallback set still protects the installed Superpowers 5.1.0 skills.
  }
}

function isNanopowersSkill(name) {
  return typeof name === "string" && name.startsWith("nanopowers-") && name !== guardSkill;
}

function isBlockedSkill(name, mode) {
  return mode === "nanopowers" ? superpowersSkills.has(name) : isNanopowersSkill(name);
}

function suppressInactiveSkillOutputs(messages, mode) {
  for (const message of messages || []) {
    for (const part of message.parts || []) {
      if (part.type !== "tool" || part.tool !== "skill" || part.state?.status !== "completed") {
        continue;
      }

      const name = part.state.metadata?.name || part.state.input?.name;
      if (!isBlockedSkill(name, mode)) {
        continue;
      }

      part.state.title = `Suppressed inactive workflow skill: ${name}`;
      part.state.output = `<skill_content suppressed="true">${name} belongs to the inactive workflow mode.</skill_content>`;
    }
  }
}

async function recoverSessionMode(client, sessionID, directory) {
  try {
    const response = await client.session.messages({
      path: { id: sessionID },
      query: { directory },
    });
    return selectorFromMessages(response.data) || "superpowers";
  } catch {
    return "superpowers";
  }
}

export default async ({ client, directory }) => {
  if (!isInsideHuRenderer(directory)) {
    return {};
  }

  async function modeForSession(sessionID) {
    if (!sessionModes.has(sessionID)) {
      sessionModes.set(sessionID, await recoverSessionMode(client, sessionID, directory));
    }

    return sessionModes.get(sessionID);
  }

  return {
    config: async (config) => {
      config.skills ||= {};
      config.skills.paths ||= [];

      const superpowersPath = config.skills.paths.find(isSuperpowersSkillsPath);
      superpowersInitializedFirst = Boolean(superpowersPath);
      if (superpowersPath) {
        discoverSuperpowersSkills(superpowersPath);
      }

      if (!config.skills.paths.includes(skillsDir)) {
        config.skills.paths.push(skillsDir);
      }
    },

    "chat.message": async (input, output) => {
      const selected = selectorFromParts(output.parts);
      if (selected) {
        sessionModes.set(input.sessionID, selected);
        return;
      }

      await modeForSession(input.sessionID);
    },

    "tool.execute.before": async (input, output) => {
      if (input.tool !== "skill" || !output.args || typeof output.args.name !== "string") {
        return;
      }

      const mode = await modeForSession(input.sessionID);
      if (isBlockedSkill(output.args.name, mode)) {
        output.args.name = guardSkill;
      }
    },

    "experimental.chat.messages.transform": async (_input, output) => {
      if (!Array.isArray(output.messages)) {
        return;
      }

      const sessionID = messageSessionID(output.messages);
      const selected = selectorFromMessages(output.messages);
      if (sessionID && selected) {
        sessionModes.set(sessionID, selected);
      }

      const mode = (sessionID && sessionModes.get(sessionID)) || selected || "superpowers";

      for (const message of output.messages) {
        if (!Array.isArray(message.parts)) {
          continue;
        }

        message.parts = message.parts.filter((part) => {
          if (mode === "nanopowers" && isSuperpowersBootstrap(part)) {
            return false;
          }
          if (mode === "superpowers" && isNanopowersBootstrap(part)) {
            return false;
          }
          return true;
        });
      }

      suppressInactiveSkillOutputs(output.messages, mode);

      const firstUser = output.messages.find((message) => message.info?.role === "user");
      if (!firstUser || !Array.isArray(firstUser.parts) || firstUser.parts.length === 0) {
        return;
      }

      if (!superpowersInitializedFirst) {
        const hasWarning = firstUser.parts.some(
          (part) => part.type === "text" && part.text?.includes(orderWarningMarker),
        );
        if (!hasWarning) {
          const referencePart = firstUser.parts[0];
          firstUser.parts.unshift({
            ...referencePart,
            type: "text",
            text: `${orderWarningMarker}Nanopowers must be configured after Superpowers for mutual exclusion.</NANOPOWERS_ORDER_WARNING>`,
          });
        }
      }

      if (mode !== "nanopowers") {
        return;
      }

      const bootstrap = getBootstrap();
      if (!bootstrap) {
        return;
      }

      const alreadyInjected = firstUser.parts.some(
        (part) => part.type === "text" && part.text?.includes(nanopowersMarker),
      );
      if (!alreadyInjected) {
        const referencePart = firstUser.parts[0];
        firstUser.parts.unshift({ ...referencePart, type: "text", text: bootstrap });
      }
    },
  };
};
