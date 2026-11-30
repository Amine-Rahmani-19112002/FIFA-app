import { Row, Col } from 'react-bootstrap';
import MatchCard from './MatchCard';

// Exercice 3 - Étape 2 : reçoit le tableau matches et affiche un MatchCard par match
export default function MatchesList({ matches }) {
  return (
    <Row xs={1} md={2} className="g-4">
      {matches.map((match) => (
        <Col key={match.id}>
          <MatchCard
            competition={match.competition}
            home={match.home}
            away={match.away}
            homeScore={match.homeScore}
            awayScore={match.awayScore}
            date={match.date}
            time={match.time}
            stadium={match.stadium}
            status={match.status}
            scorers={match.scorers}
            note={match.note}
          />
        </Col>
      ))}
    </Row>
  );
}