import {Component} from 'react'
import Loader from 'react-loader-spinner'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

const teamColors = {
  RCB: '#a4261d',
  KKR: '#5755a7',
  KXP: '#d91c1f',
  CSK: '#f7db00',
  RR: '#da237b',
  MI: '#13418b',
  SH: '#f26d22',
  DC: '#4f5db0',
}

const convertKeysToCamelCase = data => {
  if (Array.isArray(data)) {
    return data.map(item => convertKeysToCamelCase(item))
  }

  if (data !== null && typeof data === 'object') {
    return Object.keys(data).reduce((acc, key) => {
      const camelKey = key.replace(/_([a-z])/g, (_, letter) =>
        letter.toUpperCase(),
      )

      return {
        ...acc,
        [camelKey]: convertKeysToCamelCase(data[key]),
      }
    }, {})
  }

  return data
}

class TeamMatches extends Component {
  state = {
    teamData: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const formattedData = convertKeysToCamelCase(data)

    this.setState({
      teamData: formattedData,
      isLoading: false,
    })
  }

  renderLoader = () => (
    // eslint-disable-next-line react/no-unknown-property
    <div className="loader-container" testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  renderTeamMatches = () => {
    const {teamData} = this.state

    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamData

    return (
      <>
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />

        <LatestMatch latestMatchDetails={latestMatchDetails} />

        <h2 className="recent-matches-heading">Recent Matches</h2>

        <ul className="recent-matches-list">
          {recentMatches.map(eachMatch => (
            <MatchCard matchDetails={eachMatch} key={eachMatch.id} />
          ))}
        </ul>
      </>
    )
  }

  render() {
    const {isLoading} = this.state
    const {match} = this.props
    const {id} = match.params

    const backgroundColor = teamColors[id] || '#1e293b'

    return (
      <div
        className="team-matches-container"
        style={{
          backgroundImage: `linear-gradient(to bottom, ${backgroundColor}, #1e293b)`,
        }}
      >
        <div className="team-matches-content">
          {isLoading ? this.renderLoader() : this.renderTeamMatches()}
        </div>
      </div>
    )
  }
}

export default TeamMatches
