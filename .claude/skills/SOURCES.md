# Design skills: where they came from

Copied by hand from each project's GitHub repo on 2026-12-09 (the "copy the folder" install).
To update one, re-copy its folder from the same path in a newer checkout.

| Skill folder(s) | Repo @ commit | Path in repo |
| --- | --- | --- |
| frontend-design | anthropics/skills @ c82f95b | skills/frontend-design |
| design-taste-frontend | Leonxlnx/taste-skill @ 952435f | skills/taste-skill |
| impeccable | pbakaus/impeccable @ 06588f9 | .claude/skills/impeccable |
| ui-ux-pro-max | nextlevelbuilder/ui-ux-pro-max-skill @ 7a2be25 | .claude/skills/ui-ux-pro-max |
| gsap-* (8) | greensock/gsap-skills @ aed9cfd | skills/* |
| animate, choreograph, emil-design-eng, review-animations and 14 more | emilkowalski/skills @ c81f8e8 | skills/* (left out: write-swift, animate-expo, mobile-native, ask-sonner) |
| threejs-* (13) | cloudai-x/threejs-skills @ 0e18186 | skills/* |
| no-ai-design-slop, audit-ai-design-slop and the other ui/ skills, 3d-sky-background, and a web-design subset | MengTo/Skills @ 6f5ed48 | agent-skills/ui/*, agent-skills/3d/3d-sky-background, agent-skills/web-design/<picked> |

MengTo/threeui is a component library, not a skill: browse threeui.com or `npm install @designcodeio/threeui`.

Notes from review:
- design-taste-frontend runs `scripts/gate.mjs` (Node, headless Chrome) as a Stop hook while the skill is active. It only checks pages it built.
- impeccable's `scripts/impeccable` downloads a prebuilt engine binary from the author's GitHub releases on first use and checks it against `engine-checksums.txt`. It can save critiques to an impeccable.style account if you run `npx impeccable login`, and `/impeccable hooks on` writes a hook into `.claude/settings.local.json`.
