import {Component} from 'react'
import {Link} from 'react-router-dom'
import Navbar from '../Navbar'
import './index.css'

class Home extends Component {
  state = {newData: []}

  componentDidMount() {
    this.getDataFromdb()
  }

  getDataFromdb = async () => {
    const key = '6aaba71293332198dfba5cd68f745c8e'
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=en-US&page=1`

    const response = await fetch(url)
    const data = await response.json()
    const convertCamelcase = data.results.map(each => ({
      adult: each.adult,
      backdropPath: each.backdrop_path,
      genreIds: each.genre_ids,
      id: each.id,
      originalLanguage: each.original_language,
      originalTitle: each.original_title,
      overview: each.overview,
      popularity: each.popularity,
      posterPath: each.poster_path,
      releaseDate: each.release_date,
      title: each.title,
      video: each.video,
      voteAverage: each.vote_average,
      voteCount: each.vote_count,
    }))

    this.setState({newData: convertCamelcase})
  }

  render() {
    const {newData} = this.state
    const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'
    return (
      <>
        <Navbar />
        <div>
          {newData.map(each => (
            <div key={each.id} className="box-container">
              <img
                src={`${IMAGE_BASE_URL}${each.backdropPath}`}
                alt={each.title}
                className="cover_image"
              />
              <h1>Original Title:{each.originalTitle}</h1>
              <h1>{each.title}</h1>
              <p>Is adult : {each.adult ? 'Yes' : 'No'}</p>
              <p>Original Language: {each.originalLanguage}</p>
              <h4>OverView:</h4>
              <p>{each.overview}</p>
              <p>Avalible Video : {each.video ? 'Yes' : 'No'}</p>
              <p>popularity:{each.popularity}</p>
              <p>Release date: {each.releaseDate}</p>
              <div className="voying-container">
                <p>Vote Average : {each.voteAverage}</p>
                <p className="voting-count">Vote Count : {each.voteCount}</p>
              </div>
              <img
                src={`${IMAGE_BASE_URL}${each.posterPath}`}
                alt={each.title}
                className="cover_image"
              />
              <Link to={`/movie/${each.id}`} className="link">
                <button type="button">View Details</button>
              </Link>
            </div>
          ))}
        </div>
      </>
    )
  }
}

export default Home
