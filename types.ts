export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  NON_BINARY = 'Non-Binary',
  PREFER_NOT_TO_SAY = 'Prefer not to say'
}

export enum Religion {
  NONE = 'None / Agnostic / Atheist',
  CHRISTIANITY = 'Christianity',
  ISLAM = 'Islam',
  HINDUISM = 'Hinduism',
  BUDDHISM = 'Buddhism',
  JUDAISM = 'Judaism',
  SIKHISM = 'Sikhism',
  TAOISM = 'Taoism',
  SHINTO = 'Shinto',
  SPIRITUAL = 'Spiritual / New Age',
  OTHER = 'Other'
}

export enum Framework {
  ZHOUGONG = 'Zhougong (Traditional Chinese)',
  FREUD = 'Freudian (Psychoanalysis)',
  JUNG = 'Jungian (Archetypes & Collective Unconscious)',
  ISLAMIC = 'Islamic (Ibn Sirin Methodology)',
  CHRISTIAN = 'Biblical/Christian Symbology',
  HINDU = 'Hindu/Vedic',
  SCIENTIFIC = 'Modern Neuroscience/Cognitive',
  SHAMANIC = 'Shamanic/Spiritual'
}

export enum Language {
  ENGLISH = 'en',
  CHINESE_SIMPLIFIED = 'zh-CN',
  CHINESE_TRADITIONAL = 'zh-TW',
  JAPANESE = 'ja',
  KOREAN = 'ko',
  SPANISH = 'es',
  FRENCH = 'fr',
  GERMAN = 'de',
  RUSSIAN = 'ru',
  PORTUGUESE = 'pt',
  ARABIC = 'ar',
  HINDI = 'hi',
  ITALIAN = 'it',
  TURKISH = 'tr',
  VIETNAMESE = 'vi',
  THAI = 'th',
  INDONESIAN = 'id'
}

export interface DreamInput {
  content: string;
  gender: Gender;
  religion: Religion;
  framework: Framework;
  language: Language;
}

export interface InterpretationResult {
  title: string;
  summary: string;
  detailedAnalysis: string;
  keySymbols: Array<{
    symbol: string;
    meaning: string;
  }>;
  psychologicalPerspective: string;
  spiritualMessage: string;
  luckyNumbers?: string[];
  actionableAdvice: string;
}

export interface DreamHistoryItem {
  id: string;
  timestamp: number;
  input: DreamInput;
  result: InterpretationResult;
}

export interface TranslationStrings {
  title: string;
  subtitle: string;
  describeLabel: string;
  placeholder: string;
  methodLabel: string;
  backgroundLabel: string;
  genderLabel: string;
  interpretBtn: string;
  loading: string;
  resultTitle: string;
  symbolsLabel: string;
  psychLabel: string;
  spiritLabel: string;
  guidanceLabel: string;
  numbersLabel: string;
  resetBtn: string;
  error: string;
  dismiss: string;
  // History related
  historyBtn: string;
  historyTitle: string;
  noHistory: string;
  clearHistory: string;
  delete: string;
  view: string;
}
