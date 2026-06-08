import { useReducer } from "react";

function Hook()
{
    function reducer(state,action)
    {
switch(action.type)
{
    case "INC":
        return state+1;
    case "DEC":
        return state-1
case "RESET":
    return 0;
}


    }
    const initialvalue=0;
    const[state,dispatch]=useReducer(reducer,initialvalue)
    return(
        <>
        <div className="m-30">
        <h1 className="text-center">{state}</h1>
        <div className="flex gap-3 justify-center m-4">
  <button className="bg-blue-300 text-white rounded p-3"onClick={()=>dispatch({type:"INC"})}>Increment</button>
  <button className="bg-blue-300 text-white rounded p-3" onClick={()=>dispatch({type:"DEC"})}>Decrement</button>
  <button className="bg-blue-300 text-white rounded p-3" onClick={()=>dispatch({type:"RESET"})}>Reset</button>
        </div>
        </div>
        </>
    );

}
export default Hook