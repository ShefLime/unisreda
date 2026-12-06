export const coursePreviews = [
  {
    id: 'law',
    titleKey: 'courseLaw',
    subtitleKey: 'courseLawSubtitle',
    teacherKey: 'courseLawTeacher',
    nextKey: 'courseLawNext',
    progress: 68,
    language: 'RU · EN',
  },
  {
    id: 'math',
    titleKey: 'courseMath',
    subtitleKey: 'courseMathSubtitle',
    teacherKey: 'courseMathTeacher',
    nextKey: 'courseMathNext',
    progress: 42,
    language: 'RU',
  },
  {
    id: 'english',
    titleKey: 'courseEnglish',
    subtitleKey: 'courseEnglishSubtitle',
    teacherKey: 'courseEnglishTeacher',
    nextKey: 'courseEnglishNext',
    progress: 100,
    language: 'EN',
  },
] as const;

export type TCoursePreview = (typeof coursePreviews)[number];
