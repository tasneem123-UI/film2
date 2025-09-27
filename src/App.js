import './App.css';
import Home2 from './Home2';
import Popular from './Popular';
import Header from './Header';
import Up from './Up';
import MovieDetails from './MovieDetails'; // You'll need to create this component
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App bg-gray-900 min-h-screen">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home2 />} />
          <Route path="/popular" element={<Popular />} />
          <Route path="/upcoming" element={<Up />} />
          <Route path="/movie/:id" element={<MovieDetails />} /> {/* Fixed the route parameter syntax */}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;