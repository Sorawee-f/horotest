export interface UserInput {
  firstName: string;
  lastName: string;
  birthDate: string;
  birthTime: string;
  gender: string;
  isUnknownTime: boolean;
}

export interface HoroscopeData {
  unknownTimeNotice?: string;
  overview: {
    title: string;
    description: string;
    highlight: string;
  };
  strengths: {
    title: string;
    points: string[];
  };
  cautions: {
    title: string;
    points: string[];
  };
  love: {
    title: string;
    single: string;
    talking: string;
    coupled: string;
  };
  career: {
    title: string;
    analysis: string;
    tip: string;
  };
  finance: {
    title: string;
    tendency: string;
    leakWarning: string;
  };
  health: {
    title: string;
    tendency: string;
    tip: string;
  };
  currentPower: {
    title: string;
    modeName: string;
    description: string;
  };
  advice: {
    title: string;
    points: string[];
  };
  luckyElements: {
    color: string;
    number: string;
    time: string;
  };
  closingQuote: string;
}
