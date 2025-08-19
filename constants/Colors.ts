const tintColorLight = '#FF6B9D';
const tintColorDark = '#FF8AB4';

export const Colors = {
  light: {
    // Primary colors - Romantic pink/rose
    primary: '#FF6B9D',
    primaryHover: '#E55A8A',
    primaryPressed: '#CC4A77',
    
    // Background colors
    background: '#FFFFFF',
    backgroundSecondary: '#FEF7FA',
    backgroundTertiary: '#FDF2F7',
    
    // Surface colors
    surface: '#FFFFFF',
    surfaceSecondary: '#FEF7FA',
    surfaceTertiary: '#FDF2F7',
    
    // Border colors
    border: '#F0E6EA',
    borderSecondary: '#F5EDF0',
    borderTertiary: '#FAF5F7',
    
    // Text colors
    text: '#1A1A1A',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    textInverse: '#FFFFFF',
    
    // Status colors
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    
    // Shadow colors
    shadow: 'rgba(255, 107, 157, 0.08)',
    shadowSecondary: 'rgba(255, 107, 157, 0.04)',
    
    tint: tintColorLight,
    tabIconDefault: '#6B7280',
    tabIconSelected: tintColorLight,
  },
  dark: {
    // Primary colors - Romantic pink/rose
    primary: '#FF8AB4',
    primaryHover: '#FF9BC5',
    primaryPressed: '#FF7AA3',
    
    // Background colors
    background: '#0A0A0A',
    backgroundSecondary: '#1A1A1A',
    backgroundTertiary: '#2A2A2A',
    
    // Surface colors
    surface: '#1A1A1A',
    surfaceSecondary: '#2A2A2A',
    surfaceTertiary: '#3A3A3A',
    
    // Border colors
    border: '#2A2A2A',
    borderSecondary: '#3A3A3A',
    borderTertiary: '#4A4A4A',
    
    // Text colors
    text: '#FFFFFF',
    textSecondary: '#A1A1AA',
    textTertiary: '#71717A',
    textInverse: '#0A0A0A',
    
    // Status colors
    success: '#22C55E',
    warning: '#FBBF24',
    error: '#F87171',
    info: '#60A5FA',
    
    // Shadow colors
    shadow: 'rgba(255, 138, 180, 0.2)',
    shadowSecondary: 'rgba(255, 138, 180, 0.1)',
    
    tint: tintColorDark,
    tabIconDefault: '#71717A',
    tabIconSelected: tintColorDark,
  },
};

export type ColorScheme = keyof typeof Colors;
