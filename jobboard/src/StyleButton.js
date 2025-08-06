import React, {useState} from "react"

const StyleButton= ()=>
{
    const [isDisabled, setIsDisabled] = useState(false)
    function changeButtonState(){
        setIsDisabled(!isDisabled)
        setTimeout(() => {
            setIsDisabled(false)
        },5000)
    }

    return(<div> <button style={{color: 'red'}} disabled={isDisabled} onClick={changeButtonState}>This is a button</button><h1 style={{color: 'yellow'}}>This is the heading</h1></div>)
}

export default StyleButton