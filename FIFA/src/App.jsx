import { Container } from 'react-bootstrap';
import Navbar from './components/Navbar';
import PlayersList from './components/PlayersList';
import MatchesList from './components/MatchesList';
import Footer from './components/Footer';

// Exercice 2 - Étape 1 : tableau des joueurs
// (images optionnelles : placez-les dans public/players/, sinon les initiales s'affichent)
const players = [
  {
    id: 1,
    name: 'Lionel Messi',
    team: 'INT',
    nationality: 'ARG',
    jerseyNumber: 10,
    birthDate: '1987-06-24',
    position: 'RW',
    overall: 91,
    image: '/players/messi.png',
    stats: { PAC: 80, SHO: 88, PAS: 93, DRI: 95, DEF: 35, PHY: 65 },
  },
  {
    id: 2,
    name: 'Kylian Mbappé',
    team: 'RMA',
    nationality: 'FRA',
    jerseyNumber: 9,
    birthDate: '1998-12-20',
    position: 'ST',
    overall: 92,
    image: '/players/mbappe.png',
    stats: { PAC: 97, SHO: 91, PAS: 80, DRI: 92, DEF: 36, PHY: 78 },
  },
  {
    id: 3,
    name: 'Erling Haaland',
    team: 'MCI',
    nationality: 'NOR',
    jerseyNumber: 9,
    birthDate: '2000-07-21',
    position: 'ST',
    overall: 91,
    image: '/players/haaland.png',
    stats: { PAC: 89, SHO: 95, PAS: 68, DRI: 80, DEF: 45, PHY: 88 },
  },
  {
    id: 4,
    name: 'Lamine Yamal',
    team: 'FCB',
    nationality: 'ESP',
    jerseyNumber: 19,
    birthDate: '2007-07-13',
    position: 'RW',
    overall: 88,
    image: '/players/yamal.png',
    stats: { PAC: 85, SHO: 80, PAS: 84, DRI: 93, DEF: 40, PHY: 58 },
  },
  {
    id: 5,
    name: 'Vinícius Júnior',
    team: 'RMA',
    nationality: 'BRA',
    jerseyNumber: 7,
    birthDate: '2000-07-12',
    position: 'LW',
    overall: 89,
    image: '/players/vinicius.png',
    stats: { PAC: 95, SHO: 83, PAS: 79, DRI: 92, DEF: 29, PHY: 64 },
  },
  {
    id: 6,
    name: 'Jude Bellingham',
    team: 'RMA',
    nationality: 'ENG',
    jerseyNumber: 5,
    birthDate: '2003-06-29',
    position: 'CM',
    overall: 88,
    image: '/players/bellingham.png',
    stats: { PAC: 80, SHO: 84, PAS: 82, DRI: 86, DEF: 74, PHY: 83 },
  },
  {
    id: 7,
    name: 'Mohamed Salah',
    team: 'LIV',
    nationality: 'EGY',
    jerseyNumber: 11,
    birthDate: '1992-06-15',
    position: 'RW',
    overall: 89,
    image: '/players/salah.png',
    stats: { PAC: 88, SHO: 90, PAS: 81, DRI: 89, DEF: 45, PHY: 75 },
  },
  {
    id: 8,
    name: 'Cristiano Ronaldo',
    team: 'ALN',
    nationality: 'POR',
    jerseyNumber: 7,
    birthDate: '1985-02-05',
    position: 'ST',
    overall: 86,
    image: '/players/ronaldo.png',
    stats: { PAC: 76, SHO: 94, PAS: 78, DRI: 84, DEF: 35, PHY: 83 },
  },
];

// Exercice 3 - Étape 2 : tableau des matchs
const matches = [
  {
    id: 1,
    competition: 'Coupe du monde 2022 · Finale',
    home: 'ARG',
    away: 'FRA',
    homeScore: 3,
    awayScore: 3,
    date: '2022-12-18',
    time: '19:00',
    stadium: 'Lusail Iconic Stadium, Qatar',
    status: 'Terminé',
    note: 'Argentine vainqueur aux t.a.b. 4-2',
    scorers: 'Messi 23′, 108′ · Di María 36′ · Mbappé 80′, 81′, 118′',
  },
  {
    id: 2,
    competition: 'Ligue des champions 2024 · Finale',
    home: 'RMA',
    away: 'BVB',
    homeScore: 2,
    awayScore: 0,
    date: '2024-06-01',
    time: '21:00',
    stadium: 'Wembley Stadium, Londres',
    status: 'Terminé',
    scorers: 'Vinícius 74′ · Joselu 83′',
  },
  {
    id: 3,
    competition: 'Euro 2024 · Finale',
    home: 'ESP',
    away: 'ENG',
    homeScore: 2,
    awayScore: 1,
    date: '2024-07-14',
    time: '21:00',
    stadium: 'Olympiastadion, Berlin',
    status: 'Terminé',
    scorers: 'Williams 47′ · Palmer 73′ · Oyarzabal 86′',
  },
  {
    id: 4,
    competition: 'Match amical · Simulation',
    home: 'TUN',
    away: 'EGY',
    homeScore: null,
    awayScore: null,
    date: '2026-12-05',
    time: '20:00',
    stadium: 'Stade de Radès, Tunis',
    status: 'À venir',
    note: 'Match simulé',
  },
];

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Container className="py-5">
          <section id="players" className="mb-5">
            <h2 className="section-title">⚽ Joueurs stars</h2>
            <PlayersList players={players} />
          </section>

          <section id="matches">
            <h2 className="section-title">🏟️ Matchs</h2>
            <MatchesList matches={matches} />
          </section>
        </Container>
      </main>

      <Footer />
    </>
  );
}