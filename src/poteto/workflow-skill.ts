/** Load the poteto workflow skill: the skills registry first, the packaged file as fallback. */

import { readFileSync } from "node:fs";
import { dirname } from "node:path";

import type { SkillDefinition } from "@deepseek-ai/dsh-skill";

import { POTETO_MODE_SKILL_PATH } from "../lib/paths.ts";

export type WorkflowSkill = Pick<SkillDefinition, "content" | "resourceBase">;

export async function loadPotetoWorkflowSkill(
  getSkill: (name: string) => Promise<WorkflowSkill | undefined>,
  fallbackPath: string = POTETO_MODE_SKILL_PATH,
): Promise<WorkflowSkill> {
  const skill = await getSkill("poteto-mode");
  if (skill !== undefined) return skill;
  const raw = readPackagedSkill(fallbackPath);
  return {
    content: stripFrontmatter(raw, fallbackPath),
    resourceBase: { kind: "directory", path: dirname(fallbackPath) },
  };
}

function readPackagedSkill(path: string): string {
  try {
    return readFileSync(path, "utf8");
  } catch (error) {
    throw new Error(
      `poteto-mode skill is not available: cannot read ${path}: ${(error as Error).message}`,
    );
  }
}

function stripFrontmatter(raw: string, path: string): string {
  if (!raw.startsWith("---")) return raw.trim();
  const closing = raw.indexOf("\n---\n", 3);
  if (closing === -1) {
    throw new Error(`poteto-mode skill is not available: ${path} has unterminated frontmatter`);
  }
  return raw.slice(closing + 5).trim();
}
