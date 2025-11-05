import Counter from './Counter';
import logo from './logo.svg';
import './App.css';
import Todolist from './Todolist';
import { Link, Outlet } from 'react-router-dom';
import Countries from './Countries';
import Countrydetails from './Countrydetails';

function App() {
  return (
    <div  className="mybox">
      <h1>ReactJS Application by Lokesh Bandaru</h1>
      <Link to="/counter">Counter</Link>&nbsp;&nbsp;
      <Link to="/todolist">Todolist</Link>&nbsp;&nbsp;
      <Link to="/countries">Countries</Link>&nbsp;&nbsp;
      <Outlet></Outlet>
    </div>
  );
}

export default App;
