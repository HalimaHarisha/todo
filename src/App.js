import logo from './logo.svg';
import './App.css';
import ToDo from './components/ToDo.jsx';
import "../src/style/todo.css";

function App()
{
    return(<><header className="hero">My Task List</header>
    <div className="container">
        <div className="row">
            <div className="item">
                <label>Add Task</label>
            </div>
            <div className="item">
                <textarea name="" id=""></textarea>
            </div>
        </div>
    </div>
    </>)

}
export default  ToDo;