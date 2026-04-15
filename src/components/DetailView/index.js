import {Component} from 'react'

class DetailView extends Component {
  state = {detailData: []}

  componentDidMount() {
    this.getDetailViewData()
  }

  getDetailViewData = async () => {
    const key = '6aaba71293332198dfba5cd68f745c8e'
    const {match} = this.props
    const {params} = match
    const {id} = params
    const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${key}&language=en-US`
    const response = await fetch(url)
    const data = await response.json()

    console.log(data)

    const convertCamelCase = {
      adult: data.adult,
      backdropPath: data.backdrop_path,
      belongsToCollectionBackdropPath: data.belongs_to_collection.backdrop_path,
      belongsToCollectionId: data.belongs_to_collection.id,
      belongsToCollectionName: data.belongs_to_collection.name,
      belongsToCollectionPosterPath: data.belongs_to_collection.poster_path,
      budget: data.budget,
      genres: data.genres,
      homepage: data.homepage,
      id: data.id,
      imdbId: data.imdb_id,
      originalLanguage: data.original_language,
      originalTitle: data.original_title,
      overview: data.overview,
      popularity: data.popularity,
      posterPath: data.poster_path,
      productionCompanies: data.production_companies.map(each => ({
        id: each.id,
        logoPath: each.logo_path,
        name: each.name,
        originCountry: each.origin_country,
      })),
      productionCountries: data.production_countries.map(each => ({
        iso31661: each.iso_3166_1,
        name: each.name,
      })),
      releaseDate: data.release_date,
      revenue: data.revenue,
      runtime: data.runtime,
      spokenLanguages: data.spoken_languages.map(each => ({
        englishName: each.english_name,
        iso6391: each.iso_639_1,
        name: each.name,
      })),
      status: data.status,
      tagline: data.tagline,
      title: data.title,
      video: data.video,
      voteAverage: data.vote_average,
      voteCount: data.vote_count,
    }
    console.log(convertCamelCase)
    this.setState({detailData: convertCamelCase})
  }

  render() {
    const {detailData} = this.state
    const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'
    return (
      <div>
        <div key={detailData.id}>
          <img
            src={`${IMAGE_BASE_URL}${detailData.backdropPath}`}
            alt={detailData.title}
            className="cover_image"
          />
          <h1>Orginal Title : {detailData.originalTitle}</h1>
          <p>Is adult : {detailData.adult ? 'Yes' : 'No'}</p>
          <p>Budget : {detailData.budget}</p>
          <a href={detailData.homepage}>Home Page </a>
          <p>IMDB ID : {detailData.imdbId}</p>
          <p>Orginal Language : {detailData.originalLanguage}</p>
          <h4>overview</h4>
          <p>{detailData.overview}</p>
          <p>Popularity : {detailData.popularity}</p>
          <img
            src={`${IMAGE_BASE_URL}${detailData.posterPath}`}
            alt={detailData.title}
            className="cover_image"
          />
          <h1>Title : {detailData.title}</h1>
          <h4>Production Companies</h4>
          <p>ReleaseDate : {detailData.releaseDate}</p>
          <p>Status : {detailData.status}</p>
          <p>Revenue : {detailData.revenue}</p>
          <p>Runtime : {detailData.runtime}</p>
          <p>Tag Line : {detailData.tagline}</p>

          <p>Is Video Avalibile : {detailData.video ? 'Yes' : 'No'}</p>
          <p>Voting Average : {detailData.voteAverage}</p>
          <p>Vote Count : {detailData.voteCount}</p>
        </div>
      </div>
    )
  }
}

export default DetailView
