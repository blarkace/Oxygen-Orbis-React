import React from 'react'
import ReactDOM from 'react-dom'
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from 'react-router-dom'

import './style.css'
import RoomsBooking from './views/rooms-booking'
import Menu from './views/menu'
import Wellness from './views/wellness'
import Home from './views/home'
import Experiences from './views/experiences'
import DiningLounge from './views/dining-lounge'
import Contact from './views/contact'
import EventsNightlife from './views/events-nightlife'
import NotFound from './views/not-found'

const App = () => {
  return (
    <Router>
      <Switch>
        <Route component={RoomsBooking} exact path="/rooms-booking" />
        <Route component={Menu} exact path="/menu" />
        <Route component={Wellness} exact path="/wellness" />
        <Route component={Home} exact path="/" />
        <Route component={Experiences} exact path="/experiences" />
        <Route component={DiningLounge} exact path="/dining-lounge" />
        <Route component={Contact} exact path="/contact" />
        <Route component={EventsNightlife} exact path="/events-nightlife" />
        <Route component={NotFound} path="**" />
        <Redirect to="**" />
      </Switch>
    </Router>
  )
}

ReactDOM.render(<App />, document.getElementById('app'))
