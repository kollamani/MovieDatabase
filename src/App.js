import {Switch, Route} from 'react-router-dom'
import Home from './components/Home'

import Toprated from './components/TopRated'
import Upcomming from './components/Upcoming'
import DetailView from './components/DetailView'

import './App.css'

// write your code here
const App = () => (
  <Switch>
    <Route exact path="/" component={Home} />
    <Route exact path="/top-rated" component={Toprated} />
    <Route exact path="/upcoming" component={Upcomming} />
    <Route exact path="/movie/:id" component={DetailView} />
  </Switch>
)

export default App
