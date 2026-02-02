/**
 * Deduplicates skills array by skillName (case-insensitive)
 * Keeps the highest proficiency level when duplicates are found
 */
export function deduplicateSkills(skills: any[]): any[] {
  const proficiencyRank: { [key: string]: number } = {
    expert: 4,
    advanced: 3,
    intermediate: 2,
    beginner: 1,
  };

  const skillMap = new Map<string, any>();

  skills.forEach((skill) => {
    const skillNameLower = skill.skillName?.toLowerCase() || '';
    const currentProficiency = proficiencyRank[skill.proficiencyLevel?.toLowerCase() || 'beginner'] || 0;

    if (skillMap.has(skillNameLower)) {
      const existing = skillMap.get(skillNameLower);
      const existingProficiency = proficiencyRank[existing.proficiencyLevel?.toLowerCase() || 'beginner'] || 0;

      // Keep the one with higher proficiency level
      if (currentProficiency > existingProficiency) {
        skillMap.set(skillNameLower, skill);
      }
    } else {
      skillMap.set(skillNameLower, skill);
    }
  });

  return Array.from(skillMap.values());
}

/**
 * Gets color classes for skill proficiency level
 */
export function getProficiencyColor(level: string | undefined): string {
  const levelLower = level?.toLowerCase() || 'beginner';
  
  switch (levelLower) {
    case 'expert':
      return 'bg-red-100 text-red-800';
    case 'advanced':
      return 'bg-blue-100 text-blue-800';
    case 'intermediate':
      return 'bg-yellow-100 text-yellow-800';
    case 'beginner':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}
