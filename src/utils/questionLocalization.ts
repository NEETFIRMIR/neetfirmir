import type { CorrectOption, Language, Question } from '../types';

export function getQuestionText(q: Question, lang: Language): string {
  if (lang === 'mr' && q.questionMr?.trim()) return q.questionMr;
  if (lang === 'hi' && q.questionHi?.trim()) return q.questionHi;
  return q.questionEn;
}

export function getOptionText(q: Question, opt: CorrectOption, lang: Language): string {
  if (opt === 'A') {
    if (lang === 'mr' && q.optionAMr?.trim()) return q.optionAMr;
    if (lang === 'hi' && q.optionAHi?.trim()) return q.optionAHi;
    return q.optionAEn;
  }
  if (opt === 'B') {
    if (lang === 'mr' && q.optionBMr?.trim()) return q.optionBMr;
    if (lang === 'hi' && q.optionBHi?.trim()) return q.optionBHi;
    return q.optionBEn;
  }
  if (opt === 'C') {
    if (lang === 'mr' && q.optionCMr?.trim()) return q.optionCMr;
    if (lang === 'hi' && q.optionCHi?.trim()) return q.optionCHi;
    return q.optionCEn;
  }
  if (lang === 'mr' && q.optionDMr?.trim()) return q.optionDMr;
  if (lang === 'hi' && q.optionDHi?.trim()) return q.optionDHi;
  return q.optionDEn;
}

export function getExplanationText(q: Question, lang: Language): string {
  if (lang === 'mr' && q.explanationMr?.trim()) return q.explanationMr;
  if (lang === 'hi' && q.explanationHi?.trim()) return q.explanationHi;
  return q.explanationEn;
}
