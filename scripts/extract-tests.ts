import fs from "fs"
import path from "path"

interface TestCase {
  ruleId: string
  title: string
  impact: string
  tags: string[]
  incorrect: string
  correct: string
  skill: string
}

function extractCodeBlocks(content: string): { incorrect: string; correct: string } {
  let incorrect = ""
  let correct = ""

  const incorrectMatch = content.match(
    /\*\*Incorrect[^*]*\*\*[\s\S]*?```[\w]*\n([\s\S]*?)```/
  )
  if (incorrectMatch) incorrect = incorrectMatch[1].trim()

  const correctMatch = content.match(
    /\*\*Correct[^*]*\*\*[\s\S]*?```[\w]*\n([\s\S]*?)```/
  )
  if (correctMatch) correct = correctMatch[1].trim()

  return { incorrect, correct }
}

function parseFrontmatter(content: string): Record<string, string> {
  const match = content.match(/^---\n([\s\S]*?)\n---/)
  if (!match) return {}

  const fields: Record<string, string> = {}
  for (const line of match[1].split("\n")) {
    const [key, ...rest] = line.split(":")
    if (key && rest.length) {
      fields[key.trim()] = rest.join(":").trim().replace(/^["']|["']$/g, "")
    }
  }
  return fields
}

const skillsDir = path.join(process.cwd(), "skills")
if (!fs.existsSync(skillsDir)) {
  console.error("No skills/ directory found")
  process.exit(1)
}

const testCases: TestCase[] = []

const skills = fs
  .readdirSync(skillsDir)
  .filter((d) => fs.statSync(path.join(skillsDir, d)).isDirectory())

for (const skill of skills) {
  const rulesDir = path.join(skillsDir, skill, "rules")
  if (!fs.existsSync(rulesDir)) continue

  const ruleFiles = fs
    .readdirSync(rulesDir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .sort()

  for (const file of ruleFiles) {
    const content = fs.readFileSync(path.join(rulesDir, file), "utf-8")
    const fm = parseFrontmatter(content)
    const { incorrect, correct } = extractCodeBlocks(content)

    if (incorrect && correct) {
      testCases.push({
        ruleId: file.replace(".md", ""),
        title: fm.title || file,
        impact: fm.impact || "UNKNOWN",
        tags: fm.tags ? fm.tags.split(",").map((t: string) => t.trim()) : [],
        incorrect,
        correct,
        skill,
      })
    }
  }
}

const outputPath = path.join(process.cwd(), "test-cases.json")
fs.writeFileSync(outputPath, JSON.stringify(testCases, null, 2))
console.log(`Extracted ${testCases.length} test cases to ${outputPath}`)
