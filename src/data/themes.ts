export type ThemeKey = 'twilight' | 'moonlit' | 'daybreak' | 'noon';

export interface SkyThemeConfig {
  id: ThemeKey;
  label: string;
  swatch: string;
  zenith: string;
  mid: string;
  dusk: string;
  horizon: string;
  starIntensity: number;
  shootingStars: boolean;
  isLight: boolean;
  serifFont: string;
  accentColor: string;
}

export const SKY_THEMES: Record<ThemeKey, SkyThemeConfig> = {
  twilight: {
    id: 'twilight',
    label: 'Twilight',
    swatch: '#84445F',
    zenith: '#090719',
    mid: '#2D1837',
    dusk: '#84445F',
    horizon: '#E3998E',
    starIntensity: 1.0,
    shootingStars: true,
    isLight: false,
    serifFont: "'Instrument Serif', Georgia, serif",
    accentColor: '#E3998E',
  },
  moonlit: {
    id: 'moonlit',
    label: 'Moonlit',
    swatch: '#2D4C78',
    zenith: '#03050D',
    mid: '#0C1E3B',
    dusk: '#2D4C78',
    horizon: '#8FA8CF',
    starIntensity: 1.15,
    shootingStars: true,
    isLight: false,
    serifFont: "'Cormorant Garamond', Georgia, serif",
    accentColor: '#8FA8CF',
  },
  daybreak: {
    id: 'daybreak',
    label: 'Daybreak',
    swatch: '#F8BD9F',
    zenith: '#CDC3DD',
    mid: '#F7EBDE',
    dusk: '#F8BD9F',
    horizon: '#EEB3A4',
    starIntensity: 0.12,
    shootingStars: false,
    isLight: true,
    serifFont: "'Newsreader', Georgia, serif",
    accentColor: '#B85D4F',
  },
  noon: {
    id: 'noon',
    label: 'Noon',
    swatch: '#2468DA',
    zenith: '#0C3AA6',
    mid: '#2468DA',
    dusk: '#6EB0F5',
    horizon: '#9CCBFA',
    starIntensity: 0.0,
    shootingStars: false,
    isLight: false,
    serifFont: "'DM Serif Display', Georgia, serif",
    accentColor: '#FFD84D',
  },
};

export const THEME_ORDER: ThemeKey[] = ['twilight', 'moonlit', 'daybreak', 'noon'];
