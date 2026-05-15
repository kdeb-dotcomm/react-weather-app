import logo from './logo.svg';
import './App.css';

function App() {
  const date = new Date();
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  return (
    <div className="App">
      <div className = 'container'>
        <h1 className = 'container_date'>{day} {month} {year}</h1>
        <div className ='weather-info'>
          <h2 className = 'container_city'>New York</h2>
          <img className = 'container_img' src = './thunder.png' alt="Weather Icon" width='180px' />
          <h2 className = 'container_degree'>15°C</h2>
          <h2 className = 'container_description'>Cloudy</h2>
          <form>
            <input className = 'input' type="text" placeholder="Enter city name" />
            <button type="submit">Get</button>
          </form>
        </div>
        
      </div>
    </div>
  );
}

export default App;
