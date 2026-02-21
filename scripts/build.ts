import fs from "fs"
import path from "path"

interface RuleFrontmatter {
  title: string
  impact: string
  impactDescription?: string
  tags: string
}

interface Section {
  number: number
  title: string
  prefix: string
  impact: string
  description: string
}

interface Metadata {
  version: string
  organization: string
  date: string
  abstract: string
  references: string[]
}

function parseFrontmatter(content: string): {
  frontmatter: RuleFrontmatter
  body: string
} {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) throw new Error("No frontmatter found")

  const lines = match[1].split("\n")
  const fm: Record<string, string> = {}
  for (const line of lines) {
    const [key, ...rest] = line.split(":")
    if (key && rest.length) {
      fm[key.trim()] = rest.join(":").trim().replace(/^["']|["']$/g, "")
    }
  }

  return {
    frontmatter: fm as unknown as RuleFrontmatter,
    body: match[2].trim(),
  }
}

function parseSections(content: string): Section[] {
  const sections: Section[] = []
  const sectionRegex =
    /## (\d+)\. (.+?) \((\w+[-\w]*)\)\n\n\*\*Impact:\*\* (\w+[-\w]*)\s*\n\*\*Description:\*\* (.+)/g

  let match
  while ((match = sectionRegex.exec(content)) !== null) {
    sections.push({
      number: parseInt(match[1]),
      title: match[2],
      prefix: match[3],
      impact: match[4],
      description: match[5],
    })
  }

  return sections
}

function buildSkill(skillDir: string): void {
  const rulesDir = path.join(skillDir, "rules")
  const sectionsPath = path.join(rulesDir, "_sections.md")
  const metadataPath = path.join(skillDir, "metadata.json")
  const outputPath = path.join(skillDir, "AGENTS.md")

  if (!fs.existsSync(sectionsPath)) {
    console.warn(`Skipping ${skillDir}: no _sections.md`)
    return
  }

  const sections = parseSections(fs.readFileSync(sectionsPath, "utf-8"))
  const metadata: Metadata = JSON.parse(
    fs.readFileSync(metadataPath, "utf-8")
  )

  const ruleFiles = fs
    .readdirSync(rulesDir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .sort()

  const rulesBySection = new Map<string, { frontmatter: RuleFrontmatter; body: string; file: string }[]>()

  for (const file of ruleFiles) {
    const content = fs.readFileSync(path.join(rulesDir, file), "utf-8")
    const { frontmatter, body } = parseFrontmatter(content)
    const prefix = file.split("-")[0]

    if (!rulesBySection.has(prefix)) {
      rulesBySection.set(prefix, [])
    }
    rulesBySection.get(prefix)!.push({ frontmatter, body, file })
  }

  for (const rules of rulesBySection.values()) {
    rules.sort((a, b) => a.frontmatter.title.localeCompare(b.frontmatter.title))
  }

  const skillName = path.basename(skillDir)
  const title = skillName
    .replace("copilotkit-", "CopilotKit ")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())

  let output = `# ${title}\n\n`
  output += `**Version ${metadata.version}**  \n`
  output += `${metadata.organization}  \n`
  output += `${metadata.date}\n\n`
  output += `> **Note:**  \n`
  output += `> This document is mainly for agents and LLMs to follow when maintaining,  \n`
  output += `> generating, or refactoring CopilotKit codebases. Humans  \n`
  output += `> may also find it useful, but guidance here is optimized for automation  \n`
  output += `> and consistency by AI-assisted workflows.\n\n`
  output += `---\n\n`
  output += `## Abstract\n\n${metadata.abstract}\n\n`
  output += `---\n\n`

  output += `## Table of Contents\n\n`
  let ruleCounter = 0
  for (const section of sections) {
    const rules = rulesBySection.get(section.prefix) || []
    output += `${section.number}. [${section.title}](#${section.number}-${section.title.toLowerCase().replace(/\s+/g, "-")}) — **${section.impact}**\n`
    for (const rule of rules) {
      ruleCounter++
      const id = `${section.number}.${rules.indexOf(rule) + 1}`
      const anchor = rule.frontmatter.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      output += `   - ${id} [${rule.frontmatter.title}](#${id}-${anchor})\n`
    }
  }
  output += `\n---\n\n`

  for (const section of sections) {
    const rules = rulesBySection.get(section.prefix) || []
    output += `## ${section.number}. ${section.title}\n\n`
    output += `**Impact: ${section.impact}**\n\n`
    output += `${section.description}\n\n`

    for (let i = 0; i < rules.length; i++) {
      const rule = rules[i]
      const id = `${section.number}.${i + 1}`
      output += `### ${id} ${rule.frontmatter.title}\n\n`
      output += `**Impact: ${rule.frontmatter.impact}`
      if (rule.frontmatter.impactDescription) {
        output += ` (${rule.frontmatter.impactDescription})`
      }
      output += `**\n\n`
      output += `${rule.body}\n\n`
    }
  }

  output += `---\n\n## References\n\n`
  for (const ref of metadata.references) {
    output += `- ${ref}\n`
  }

  fs.writeFileSync(outputPath, output)
  console.log(`Built ${outputPath} (${ruleCounter} rules)`)
}

const skillsDir = path.join(process.cwd(), "skills")

if (!fs.existsSync(skillsDir)) {
  console.error("No skills/ directory found")
  process.exit(1)
}

const skills = fs
  .readdirSync(skillsDir)
  .filter((d) => fs.statSync(path.join(skillsDir, d)).isDirectory())

for (const skill of skills) {
  buildSkill(path.join(skillsDir, skill))
}

console.log(`\nBuild complete: ${skills.length} skills processed`)
