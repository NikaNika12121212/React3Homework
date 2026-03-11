import './App.css'
import Cards from './components/Cards'
import data from './data'

function App() {

  const openSite = () => {
    window.open('https://lichess.org/', '_blank')
  }

  return (
    <div className="App">

      <div className="button-container">
        <button onClick={openSite}>
          Go to Lichess
        </button>
      </div>

      <div className="cards-container">
        {data.map(item => (
          <Cards
            key={item.id}
            CardName={item.name}
            CardImg={item.img}
            CardDescription={item.description}
          />
        ))}
      </div>

    </div>
  )
}

export default App