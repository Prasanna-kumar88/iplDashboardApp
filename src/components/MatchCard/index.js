// Write your code here
import './index.css'

const MatchCard = props => {
  const {matchDetails} = props

  const {competingTeam, competingTeamLogo, matchStatus, result} = matchDetails

  const statusClass = matchStatus === 'Won' ? 'match-won' : 'match-lost'

  return (
    <li className="match-card">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="competing-team-logo"
      />

      <h3 className="competing-team-name">{competingTeam}</h3>

      <p className="match-result">{result}</p>

      <p className={`match-status ${statusClass}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
