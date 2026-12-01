import type { IconType } from 'react-icons';
import { LuBot, LuCode, LuDatabase, LuSparkles } from 'react-icons/lu';
import {
  SiCss,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from 'react-icons/si';

type SkillListVariant = 'technology' | 'soft-skill';

interface SkillListProps {
  skills: string[];
  variant?: SkillListVariant;
}

const technologyIcons: Record<string, IconType> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  Javascript: SiJavascript,
  TypeScript: SiTypescript,
  Typescript: SiTypescript,
  React: SiReact,
  'Node.js': SiNodedotjs,
  SQL: LuDatabase,
  Git: SiGit,
  'Agentic AI': LuBot,
  'AI development with OpenCode': LuSparkles,
};

export function SkillList({ skills, variant }: SkillListProps) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {skills.map((skill) => {
        const Icon = variant === 'technology' ? technologyIcons[skill] ?? LuCode : null;
        const variantClass = variant ? ` skill-tag--${variant}` : '';

        return (
          <li className={`skill-tag${variantClass}`} key={skill}>
            {Icon && <Icon className="skill-tag-icon" aria-hidden="true" focusable="false" />}
            {skill}
          </li>
        );
      })}
    </ul>
  );
}
