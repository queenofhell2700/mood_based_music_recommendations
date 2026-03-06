/*import {useState} from "react";
import axios from "axios";
import "./App.css";
function App(){
    const[text,setText]=useState("Sanjith Hegde");
    const[video,setVideo]=useState([]);

    //ERROR WAS HERE
    /*const getVideo=async()=>{
        const res=await axios.post("http://localhost:5000/mood",
        {text:text});
        setVideo(res.data);       
    };*/

   /* const getVideo = async () => {
    try {
        // Changed from 5000 to 5005 to match your working API test
        //const res = await axios.post("http://localhost:5005/mood", { text: text });
        const res= await axios.post("https://mood-based-music-recommendations.onrender.com/mood", { mood });
        
        console.log("Success! Data received:", res.data);
        setVideo(res.data); // This triggers the UI to show the videos
    } catch (err) {
        console.error("The frontend is still failing to reach the backend:", err);
    }
    };
    
    return(
        <div className="app">
            <h1>Mood Based Recommender</h1>
            <input placeholder="How is your mood today"
            onChange={(e)=>setText(e.target.value)}/>
            <button onClick={getVideo}>Predict</button>

            <div className="video">
                {video.map(v=>(
                    <iframe width="640" 
                    key={v.id.videoId}
                    height="360"                    
                     src={`https://www.youtube.com/embed/${v.id.videoId}`}
                    title="video"
                    />
                ))}
            </div>

        </div>
    )
}
export default App;*/


import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [text, setText] = useState(""); // Changed default to empty string
  const [video, setVideo] = useState([]);

  const getVideo = async () => {
    try {
      // We send 'mood' as the key because your backend looks for req.body.mood
      // We use 'text' as the value because that's what your input stores
      const res = await axios.post("https://mood-based-music-recommendations.onrender.com/mood", { mood: text });
      
      console.log("Success! Data received:", res.data);
      setVideo(res.data); 
    } catch (err) {
      console.error("The frontend is still failing to reach the backend:", err);
    }
  };
  
  return (
    <div className="app">
      <h1>Mood Based Recommender</h1>
      <input 
        placeholder="How is your mood today"
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={getVideo}>Predict</button>

      <div className="video-container">
        {video.map(v => (
          <iframe 
            width="640" 
            key={v.id.videoId}
            height="360"                    
            src={`https://www.youtube.com/embed/${v.id.videoId}`}
            title="video"
            allowFullScreen
          />
        ))}
      </div>
    </div>
  );
}

export default App;