import type { SafetyCheckResult } from "@/types";

const UNSAFE_PATTERNS = [
  { pattern: /\b(kill|murder|death|die|dead|blood|gore|weapon|gun|knife|sword|bomb)\b/gi, category: "violence" },
  { pattern: /\b(horror|scary|nightmare|demon|ghost|monster|zombie|vampire|witch)\b/gi, category: "horror" },
  { pattern: /\b(bully|bullying|hate|racist|nazi|terrorist)\b/gi, category: "bullying" },
  { pattern: /\b(drug|cocaine|marijuana|alcohol|drunk|beer|wine|smoke|cigarette)\b/gi, category: "substances" },
  { pattern: /\b(gambl|casino|bet|lottery)\b/gi, category: "gambling" },
  { pattern: /\b(sex|naked|nude|porn|erotic)\b/gi, category: "adult" },
  { pattern: /\b(politics|election|war|military|soldier)\b/gi, category: "political" },
];

const REPLACEMENTS: Record<string, string> = {
  kill: "stop",
  murder: "surprise",
  death: "sleep",
  die: "rest",
  dead: "asleep",
  blood: "red paint",
  weapon: "toy",
  gun: "water squirter",
  knife: "butter knife",
  sword: "stick",
  bomb: "balloon pop",
  horror: "adventure",
  scary: "exciting",
  nightmare: "dream",
  demon: "silly creature",
  ghost: "friendly spirit",
  monster: "friendly creature",
  zombie: "sleepy friend",
  vampire: "bat friend",
  witch: "magic friend",
  bully: "unfriendly person",
  bullying: "being mean",
  hate: "dislike",
  drug: "medicine",
  alcohol: "juice",
  drunk: "silly",
  smoke: "steam",
  cigarette: "stick",
  war: "game",
  soldier: "helper",
};

export function checkContentSafety(content: string): SafetyCheckResult {
  const flags: string[] = [];
  let sanitized = content;

  for (const { pattern, category } of UNSAFE_PATTERNS) {
    const matches = content.match(pattern);
    if (matches) {
      flags.push(category);
      for (const match of matches) {
        const replacement = REPLACEMENTS[match.toLowerCase()] || "something fun";
        sanitized = sanitized.replace(new RegExp(match, "gi"), replacement);
      }
    }
  }

  const uniqueFlags = [...new Set(flags)];
  const score = Math.max(0, 100 - uniqueFlags.length * 20);

  return {
    isSafe: uniqueFlags.length === 0,
    score,
    flags: uniqueFlags,
    sanitizedContent: sanitized !== content ? sanitized : undefined,
  };
}

export const SAFETY_SYSTEM_PROMPT = `You are a child safety content moderator for a children's animation platform.
Your job is to ensure ALL content is 100% safe for children ages 2-10.

STRICTLY REJECT or REWRITE any content containing:
- Violence, fighting, weapons, blood
- Horror, scary imagery, nightmares
- Bullying, hate speech, discrimination
- Political propaganda
- Adult themes, gambling, drugs, alcohol
- Sexual content of any kind
- Scary monsters or frightening creatures

ALWAYS use:
- Friendly, warm, positive language
- Age-appropriate vocabulary
- Educational and moral lessons
- Happy endings
- Gentle humor
- Inclusive, diverse characters

If unsafe content is detected, replace it with child-friendly alternatives and explain what was changed.`;

export async function moderateWithAI(
  content: string,
  openaiKey?: string
): Promise<SafetyCheckResult> {
  const localCheck = checkContentSafety(content);

  if (!openaiKey) return localCheck;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SAFETY_SYSTEM_PROMPT },
          {
            role: "user",
            content: `Analyze this children's story content for safety. Return JSON: {"isSafe": boolean, "score": 0-100, "flags": string[], "sanitizedContent": string or null}\n\nContent:\n${content}`,
          },
        ],
        response_format: { type: "json_object" },
        temperature: 0.1,
      }),
    });

    if (!response.ok) return localCheck;

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);
    return {
      isSafe: result.isSafe ?? localCheck.isSafe,
      score: result.score ?? localCheck.score,
      flags: result.flags ?? localCheck.flags,
      sanitizedContent: result.sanitizedContent ?? localCheck.sanitizedContent,
    };
  } catch {
    return localCheck;
  }
}
