import { teams } from '../data/teams';

// Affiche le "logo" : un badge coloré pour un club, un drapeau pour une sélection
export default function TeamBadge({ teamKey, size = 56 }) {
  const team = teams[teamKey];

  if (team.type === 'nation') {
    return <span className="flag-logo" style={{ fontSize: size * 0.8 }}>{team.flag}</span>;
  }

  return (
    <div
      className="team-badge"
      style={{ background: team.color, width: size, height: size, fontSize: size * 0.26 }}
    >
      {team.abbr}
    </div>
  );
}