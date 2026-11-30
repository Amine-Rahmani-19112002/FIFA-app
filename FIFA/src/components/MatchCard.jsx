import { Card, Badge, Row, Col } from 'react-bootstrap';
import TeamBadge from './TeamBadge';
import { teams } from '../data/teams';

// Exercice 3 - Étape 1 : une carte pour un match
export default function MatchCard({
  competition,
  home,
  away,
  homeScore,
  awayScore,
  date,
  time,
  stadium,
  status,
  scorers,
  note,
}) {
  const finished = status === 'Terminé';
  const formattedDate = new Date(date + 'T12:00:00').toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Card className="match-card h-100">
      <Card.Header className="text-center small fw-bold text-uppercase">
        {competition}
      </Card.Header>

      <Card.Body>
        <Row className="align-items-center text-center">
          <Col xs={4}>
            <TeamBadge teamKey={home} />
            <div className="team-name">{teams[home].name}</div>
          </Col>

          <Col xs={4}>
            <div className="score">
              {finished ? `${homeScore} - ${awayScore}` : 'VS'}
            </div>
            {note && <small className="text-muted">{note}</small>}
          </Col>

          <Col xs={4}>
            <TeamBadge teamKey={away} />
            <div className="team-name">{teams[away].name}</div>
          </Col>
        </Row>

        <div className="text-center mt-3">
          <Badge bg={finished ? 'success' : 'warning'} text={finished ? undefined : 'dark'}>
            {status}
          </Badge>
        </div>

        <p className="text-center small mt-3 mb-1">
          📅 {formattedDate} · 🕒 {time}
        </p>
        <p className="text-center small text-muted mb-0">📍 {stadium}</p>

        {scorers && <p className="text-center small mt-2 mb-0">⚽ {scorers}</p>}
      </Card.Body>
    </Card>
  );
}