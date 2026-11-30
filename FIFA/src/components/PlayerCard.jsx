import { useState } from 'react';
import { Card } from 'react-bootstrap';
import TeamBadge from './TeamBadge';
import { teams } from '../data/teams';
import { calculateAge } from '../utils/age';

// Exercice 1 : une carte joueur façon "carte FIFA", alimentée par les props
export default function PlayerCard({
  name,
  team,
  nationality,
  jerseyNumber,
  birthDate,
  position,
  overall,
  image,
  stats,
}) {
  const [imgError, setImgError] = useState(false);
  const age = calculateAge(birthDate);
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  const showImage = image && !imgError;

  return (
    <Card className="player-card h-100" style={{ borderColor: teams[team].color }}>
      <div className="card-header-row">
        <span className="overall">{overall}</span>
        <span className="position">{position}</span>
        <span className="flag">{teams[nationality].flag}</span>
      </div>

      <div className="player-photo">
        {showImage ? (
          <img src={image} alt={name} onError={() => setImgError(true)} />
        ) : (
          <span className="initials">{initials}</span>
        )}
      </div>

      <Card.Body className="text-center">
        <Card.Title className="player-name">{name}</Card.Title>

        <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
          <TeamBadge teamKey={team} size={28} />
          <small>{teams[team].name}</small>
        </div>

        <div className="info-line">
          <span>🌍 {teams[nationality].name}</span>
          <span>👕 #{jerseyNumber}</span>
          <span>🎂 {age} ans</span>
        </div>

        <div className="stats-row">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key}>
              <strong>{value}</strong>
              <small>{key}</small>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}