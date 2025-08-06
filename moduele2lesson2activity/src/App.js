import ProfileCard from './ProfileCard';

const App = () => {
  const profile = 
    {
      image: "https://example.com/image1.jpg",
      name: "John Doe",
      jobTitle: "Frontend Developer",
      bio: "Passionate about creating user-friendly web applications.",
      age: 23
    }
  const profile2 ={
      image: "https://example.com/image1.jpg",
      name:"Jane Doe",
      jobTitle: "Backend Developer",
      bio: "Passionate about creating user-friendly backend applications.",
      age: 32
    }
    // Add at least 2 more profile objects here;

  return (
    <div className="app">
      <h1>Team Profiles</h1>
      <ProfileCard image={profile.image} name={profile.name} jobTitle={profile.jobTitle} bio={profile.bio} age={profile.age}/>
      <ProfileCard image={profile2.image} name={profile2.name} jobTitle={profile2.jobTitle} bio={profile2.bio} age={profile2.age}/>

      {/* Use the map function here to render ProfileCard components */}
    </div>
  );
};

export default App;