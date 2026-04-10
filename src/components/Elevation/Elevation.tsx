import { shadows, specialShadows, ShadowLevel } from '../../tokens/elevation';
import './Elevation.css';

/* --------------------------------------------------------------------------
   Single shadow card
   -------------------------------------------------------------------------- */
export interface ElevationCardProps {
  /** The shadow level to display */
  level: ShadowLevel;
  /** Optional label override */
  label?: string;
}

export function ElevationCard({ level, label }: ElevationCardProps) {
  const token = shadows[level];

  return (
    <div className="elevation-card" style={{ boxShadow: token.value }}>
      <span className="elevation-card__level">{label || level}</span>
      <span className="elevation-card__desc">{token.description}</span>
      <code className="elevation-card__value">{token.value}</code>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Full elevation showcase
   -------------------------------------------------------------------------- */
export interface ElevationShowcaseProps {
  /** Whether to include special-purpose shadows */
  showSpecial?: boolean;
}

export function ElevationShowcase({ showSpecial = true }: ElevationShowcaseProps) {
  const levels = Object.keys(shadows) as ShadowLevel[];

  return (
    <div className="elevation-showcase">
      <div className="elevation-showcase__section">
        <h3 className="elevation-showcase__heading">Core Elevation Scale</h3>
        <p className="elevation-showcase__note">
          Base color: #212121 (Gray 900) at varying opacities. Same for web and mobile.
        </p>
        <div className="elevation-showcase__grid">
          {levels.map((level) => (
            <ElevationCard key={level} level={level} />
          ))}
        </div>
      </div>

      {showSpecial && (
        <div className="elevation-showcase__section">
          <h3 className="elevation-showcase__heading">Special-Purpose Shadows</h3>
          <div className="elevation-showcase__grid">
            {Object.entries(specialShadows).map(([key, token]) => (
              <div
                key={key}
                className="elevation-card"
                style={{ boxShadow: token.value }}
              >
                <span className="elevation-card__level">{key}</span>
                <span className="elevation-card__desc">{token.description}</span>
                <code className="elevation-card__value">{token.value}</code>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="elevation-showcase__section">
        <h3 className="elevation-showcase__heading">Shadow Hierarchy</h3>
        <p className="elevation-showcase__note">
          Shadows stack visually to create depth. Use higher elevation for elements that float above others.
        </p>
        <div className="elevation-showcase__hierarchy">
          {[...levels].reverse().map((level, i) => (
            <div
              key={level}
              className="elevation-showcase__layer"
              style={{
                boxShadow: shadows[level].value,
                zIndex: levels.length - i,
              }}
            >
              <span className="elevation-card__level">{level}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
