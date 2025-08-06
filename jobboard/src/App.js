import './App.css';
import jobboard from "./jobboard.js"
import StyleButton from './StyleButton.js';
import JobCounter from './JobCounter.js';

function App() {
  return (
    <div className="App">
      <StyleButton/>
      <JobCounter/>
    </div>
  )
}
    const JobBoard = () => {
  const companyName = "TechCorp";
  const jobCount = 5; // You can change this value to test different scenarios
	
  const getJobMessage = () => {
  // Implement this function
  // If jobCount is 0, return "No jobs to schedule today" 
  // Otherwise, return "Jobs running today from bot: {jobCount}"
  }

 return (
  <div>
   <h1>{/* Display company name here */}</h1>
   <p>{/* Use getJobMessage() here */}</p>
  </div>
 );
};

export default App;
