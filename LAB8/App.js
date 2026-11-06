import React,{Component} from "react";
import JokeList from "./jokeList";
class App extends Component{
  render(){
    const jokes=[
      {setup:"Why don't scientist trust atoms?",punchline:"Because they make up Evervything!"},
      {setup:"What do you get if you cross a cat with a dark horse?",punchline:"Kitty Perry"},
    ];
    return(
      <div >
        <h1>Joke List</h1>
        <JokeList jokes={jokes}/>
      </div>
    );
  }
}
export default App;