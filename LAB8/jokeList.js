import React,{Component} from "react";
import Joke from "./joke";
class JokeList extends Component{
    render(){
        const {jokes}=this.props;
        return(
            <div>
                {jokes.map((joke,index)=>(
                    <Joke key={index} joke ={joke}/>
                ))}
            </div>
        );
    }
}
export default JokeList;