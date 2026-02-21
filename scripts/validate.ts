import fs from "fs"
import path from "path"

const VALID_IMPACTS = [
  "CRITICAL",
  "HIGH",
  "MEDIUM-HIGH",
  "MEDIUM",
  "LOW-MEDIUM",
  "LOW",
]

interface ValidationError {
  file: string
  errors: string[]
}

function validateRule(filePath: string): string[] {
  const errors: string[] = []
  const content = fs.readFileSync(filePath, "utf-8")

  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/)
  if (!fmMatch) {
    errors.push("Missing frontmatter (--- delimiters)")
    return errors
  }

  const fm = fmMatch[1]
  const lines = fm.split("\n")
  const fields: Record<string, string> = {}
  for (const line of lines) {
    const [key, ...rest] = line.split(":")
    if (key && rest.length) {
      fields[key.trim()] = rest.join(":").trim().replace(/^["']|["']$/g, "")
    }
  }

  if (!fields.title) errors.push("Missing 'title' in frontmatter")
  if (!fields.impact) {
    errors.push("Missing 'impact' in frontmatter")
  } else if (!VALID_IMPACTS.includes(fields.impact)) {
    errors.push(
      `Invalid impact '${fields.impact}'. Must be one of: ${VALID_IMPACTS.join(", ")}`
    )
  }
  if (!fields.tags) errors.push("Missing 'tags' in frontmatter")

  const body = content.slice(fmMatch[0].length).trim()
  if (!body.startsWith("##")) {
    errors.push("Body should start with a ## heading matching the title")
  }

  if (!body.includes("**Incorrect")) {
    errors.push("Missing '**Incorrect' code example")
  }
  if (!body.includes("**Correct")) {
    errors.push("Missing '**Correct' code example")
  }

  const codeBlocks = (body.match(/```/g) || []).length
  if (codeBlocks < 4) {
    errors.push(
      `Expected at least 2 code blocks (4 backtick pairs), found ${codeBlocks / 2}`
    )
  }

  return errors
}

function validateSections(filePath: string): string[] {
  const errors: string[] = []
  const content = fs.readFileSync(filePath, "utf-8")

  const sectionRegex = /## \d+\. .+ \(\w+[-\w]*\)/g
  const sections = content.match(sectionRegex)

  if (!sections || sections.length === 0) {
    errors.push("No sections found. Expected format: ## N. Title (prefix)")
  }

  return errors
}

const skillsDir = path.join(process.cwd(), "skills")
if (!fs.existsSync(skillsDir)) {
  console.error("No skills/ directory found")
  process.exit(1)
}

const allErrors: ValidationError[] = []
let totalRules = 0

const skills = fs
  .readdirSync(skillsDir)
  .filter((d) => fs.statSync(path.join(skillsDir, d)).isDirectory())

for (const skill of skills) {
  const rulesDir = path.join(skillsDir, skill, "rules")
  if (!fs.existsSync(rulesDir)) continue

  const sectionsPath = path.join(rulesDir, "_sections.md")
  if (fs.existsSync(sectionsPath)) {
    const errors = validateSections(sectionsPath)
    if (errors.length) {
      allErrors.push({ file: sectionsPath, errors })
    }
  }

  const ruleFiles = fs
    .readdirSync(rulesDir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))

  totalRules += ruleFiles.length

  for (const file of ruleFiles) {
    const filePath = path.join(rulesDir, file)
    const errors = validateRule(filePath)
    if (errors.length) {
      allErrors.push({ file: filePath, errors })
    }
  }
}

if (allErrors.length === 0) {
  console.log(`All ${totalRules} rules across ${skills.length} skills are valid.`)
} else {
  console.error(`\nValidation errors found:\n`)
  for (const { file, errors } of allErrors) {
    console.error(`  ${file}:`)
    for (const error of errors) {
      console.error(`    - ${error}`)
    }
  }
  console.error(
    `\n${allErrors.length} file(s) with errors out of ${totalRules} rules`
  )
  process.exit(1)
}
