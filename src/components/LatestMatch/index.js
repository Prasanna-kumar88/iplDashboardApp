// Write your code here
import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props

  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
    matchStatus,
  } = latestMatchDetails

  const statusClass = matchStatus === 'Won' ? 'match-won' : 'match-lost'

  return (
    <div className="latest-match-container">
      <h2 className="latest-match-heading">Latest Match</h2>

      <div className="latest-match-card">
        <div className="latest-match-details">
          <div className="latest-match-team">
            <h2>{competingTeam}</h2>
            <p>{date}</p>
            <p>{venue}</p>
            <p>{result}</p>
          </div>

          <img
            src={competingTeamLogo}
            alt={`latest match ${competingTeam}`}
            className="latest-match-logo"
          />
        </div>

        <hr className="latest-match-divider" />

        <div className="match-additional-details">
          <div>
            <p className="detail-label">First Innings</p>
            <p>{firstInnings}</p>

            <p className="detail-label">Second Innings</p>
            <p>{secondInnings}</p>

            <p className="detail-label">Man Of The Match</p>
            <p>{manOfTheMatch}</p>

            <p className="detail-label">Umpires</p>
            <p>{umpires}</p>
          </div>

          <div>
            <p className="detail-label">Match Status</p>
            <p className={statusClass}>{matchStatus}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
