import { useState } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import PlayerCard from './PlayerCard';
import { teams } from '../data/teams';

// Exercice 2 : reçoit le tableau players, le parcourt avec .map()
// et affiche une PlayerCard par joueur. Bonus : filtre par équipe.
export default function PlayersList({ players }) {
  const [filter, setFilter] = useState('ALL');

  const clubs = [...new Set(players.map((p) => p.team))];
  const visiblePlayers =
    filter === 'ALL' ? players : players.filter((p) => p.team === filter);

  return (
    <>
      <div className="filter-bar mb-4">
        <Button
          variant={filter === 'ALL' ? 'warning' : 'outline-warning'}
          onClick={() => setFilter('ALL')}
        >
          Tous
        </Button>
        {clubs.map((club) => (
          <Button
            key={club}
            variant={filter === club ? 'warning' : 'outline-warning'}
            onClick={() => setFilter(club)}
          >
            {teams[club].name}
          </Button>
        ))}
      </div>

      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {visiblePlayers.map((player) => (
          <Col key={player.id}>
            <PlayerCard
              name={player.name}
              team={player.team}
              nationality={player.nationality}
              jerseyNumber={player.jerseyNumber}
              birthDate={player.birthDate}
              position={player.position}
              overall={player.overall}
              image={player.image}
              stats={player.stats}
            />
          </Col>
        ))}
      </Row>
    </>
  );
}