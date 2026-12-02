import { Text } from 'react-native';

// Split by Tamil grapheme cluster so combining marks stay with their base letter.
const LETTERS = [
  { char: 'க', color: '#D4145A' },
  { char: 'ல்', color: '#FB8500' },
  { char: 'யா', color: '#2E9E5B' },
  { char: 'ண', color: '#0077B6' },
  { char: 'ம்', color: '#7B2FF7' },
];

export function KalyanamText({ fontSize = 14 }: { fontSize?: number }) {
  return (
    <Text
      accessibilityLabel="கல்யாணம்"
      style={{ fontSize, lineHeight: fontSize * 1.5, fontWeight: '700' }}>
      {LETTERS.map(({ char, color }) => (
        <Text key={char} style={{ color }}>
          {char}
        </Text>
      ))}
    </Text>
  );
}
