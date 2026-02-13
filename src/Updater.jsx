

import React, {useState} from 'react';

function Updater(){
    const [count, setCount] = useState(0);

    function increment(){
        //Uses the CURRENT state to calculate the NEXT state.
        //set function do not trigger an update
        //React batches together state updates for performance reasons
        //NEXT state becomes the CURRENT state after an update.
        //Takes the PENDING state to calculate NEXT state
        //React puts your updater function in a queue (waiting in line)
        //During the next render, it will call them in the same order.
        setCount(c => c+1);
        setCount(c => c+1);
        setCount(c => c+1);
    }

    function decrement(){
        setCount(c => c-1);
        setCount(c => c-1);
    }

    function reset(){
        setCount(c => c=0);
    }

    return(<div>
        <p className="count-display">{count}</p>
        <button onClick={increment}>Increment</button>

        
        <button onClick={decrement}>Decrement</button>

        
        <button onClick={reset}>Reset</button>
        </div>
    );
}

export default Updater