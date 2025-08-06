import React, {useState} from "react"

const JobCounter=()=> {
    const [jobCount,setJobCount]=useState(0)
    const handleaddjob=()=>{
        setJobCount(jobCount+1)
    }
    return(<div><h1>JobCounter</h1><p>{jobCount}</p><button onClick={handleaddjob}>Add Job</button></div>)

}
export default JobCounter