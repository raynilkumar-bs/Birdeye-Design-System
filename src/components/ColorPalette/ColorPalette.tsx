import { colors, ColorFamily } from '../../tokens';
import './ColorPalette.css';

interface ColorSwatchProps {
  name: string;
  hex: string;
}

function ColorSwatch({ name, hex }: ColorSwatchProps) {
  const isLight =
    parseInt(hex.slice(1, 3), 16) * 0.299 +
    parseInt(hex.slice(3, 5), 16) * 0.587 +
    parseInt(hex.slice(5, 7), 16) * 0.114 >
    150;

  return (
    <div className="color-swatch" style={{ backgroundColor: hex }}>
      <span className="color-swatch__label" style={{ color: isLight ? '#212121' : '#ffffff' }}>
        {name}
      </span>
      <span className="color-swatch__hex" style={{ color: isLight ? '#454545' : '#e5e5e5' }}>
        {hex}
      </span>
    </div>
  );
}

export interface ColorPaletteProps {
  /** Which color family to display */
  family: ColorFamily;
}

export function ColorPalette({ family }: ColorPaletteProps) {
  const shades = colors[family];

  return (
    <div className="color-palette">
      <h3 className="color-palette__title">{family.charAt(0).toUpperCase() + family.slice(1)}</h3>
      <div className="color-palette__grid">
        {Object.entries(shades).map(([shade, hex]) => (
          <ColorSwatch key={shade} name={`${family}-${shade}`} hex={hex} />
        ))}
      </div>
    </div>
  );
}

export interface AllColorsProps {
  /** Show all color families together */
  columns?: number;
}

export function AllColors({ columns = 2 }: AllColorsProps) {
  const families = Object.keys(colors) as ColorFamily[];

  return (
    <div className="all-colors" style={{ columns }}>
      {families.map((family) => (
        <ColorPalette key={family} family={family} />
      ))}
    </div>
  );
}
