import React from 'react'
import './App.css';
import Membre from './components/Membre';

const league = {
  membre1: {
    nom: 'Batman',
    age: 48
  },
  membre2: {
    nom: 'Superman',
    age: 46
  },
  membre3: {
    nom: 'Wonder Woman',
    age: 79
  },
  membre4: {
    nom: 'Catwoman',
    age: 35
  },
  membre5: {
    nom: 'Robin',
    age: 23
  }
}
// Exercice Faire + 2 pour chaque membre
class App extends React.Component
{
  state = {
    league : league,
    plus: 2,
    isShow: false
  }
  handleClick = (id, nb) => {
    // Pour modifier un state type objet
    // Copie du state
    const league = {...this.state.league}
    league[id].age += nb
    this.setState({league: league})
  }
  handleShow = () => {
    const isShow = !this.state.isShow
    this.setState({isShow})
  }
  handleChange = (event, id) => {
    const league = {...this.state.league}
    const nom = event.target.value
    league[id].nom = nom
    this.setState({league:league})
  }
  hideName = (id) => {
    const league = {...this.state.league}
    league[id].nom = 'X'
    league[id].age = 0
    this.setState({league:league})
  }

  render() {
    const list = Object.keys(this.state.league).map(iteration => {
      return (
        <Membre 
          key= {iteration}
          nom={this.state.league[iteration].nom}
          age={this.state.league[iteration].age}  
          handleChange={(event) => this.handleChange(event, iteration)}
          hideName={() => this.hideName(iteration)}
          plus={this.state.plus}
          handleClick={() => this.handleClick(iteration, this.state.plus)}
        />
      )
    })
    return(
    <>
      <h1>Test</h1>
      {list}

    </>
    )
  }
}

export default App;
