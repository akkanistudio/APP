export enum AppStage {
  WELCOME = 'WELCOME',
  BUTTON_CHASE = 'BUTTON_CHASE',
  IMPOSSIBLE_FORM = 'IMPOSSIBLE_FORM',
  FAKE_LOADING = 'FAKE_LOADING',
  ERROR_SCREEN = 'ERROR_SCREEN',
  SUCCESS = 'SUCCESS' // Unreachable ideally
}

export interface TrollContent {
  headline: string;
  subtext: string;
}

export interface ImpossibleQuestion {
  question: string;
  placeholder: string;
  hint: string;
}