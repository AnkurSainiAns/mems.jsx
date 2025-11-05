import { useState } from "react";
import photo from "../assets/images/main.png";
import "./Styles.css";
export default function Main() {
  const [memes, setMemes] = useState({
    topText: "",
    bottom: "",
    photo: photo,
  });

  function inpuT(event) {
  const { name, value } = event.target; 
  console.log(value);
  setMemes(prevMeme => ({
    ...prevMeme,
    [name === "toptext" ? "topText" : "bottom"]: value
  }));
}



  return (
    <>
      <main>
        <div className="all">
          <label> Top Line
            <input
              type="text"
              name="toptext"
              placeholder="memes ki phali line"
              onChange={inpuT}
              value={memes.topText}
            />
          </label>

          <label>Last Line
            <input
              type="text"
              name="lasttext"
              placeholder="memes ki last line"
              onChange={inpuT}
              value={memes.bottom}
            />
          </label>
          </div>
          <button>Memes Generate</button>
        
        <div className="contain">
          <span className="top"> {memes.topText}</span>
          <img src={memes.photo} />
          <span className="bot"> {memes.bottom}</span>
        </div>
        
      </main>
    </>
  );
}
