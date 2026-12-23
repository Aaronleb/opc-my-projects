export interface SegmentGroupRule {
  groupTag: string;
  tags: string[];
  excludedTags?: string[];
}

export function evaluateSegment(userTags: string[], rule: SegmentGroupRule): boolean {
  const excluded = rule.excludedTags ?? [];
  if (excluded.some((tag) => userTags.includes(tag))) {
    return false;
  }
  if (rule.tags.length === 0) {
    return true;
  }
  return rule.tags.some((tag) => userTags.includes(tag));
}

export function matchesMultiGroup(
  userTags: string[],
  rules: SegmentGroupRule[],
  excluded: string[],
): boolean {
  if (excluded.some((tag) => userTags.includes(tag))) {
    return false;
  }
  return rules.every((rule) => {
    if (rule.tags.length === 0) return true;
    return rule.tags.some((tag) => userTags.includes(tag));
  });
}
