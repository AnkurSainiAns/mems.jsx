import memes from "../assets/images/memes.png"
import "./Styles.css"
export default function Header(){
    return(
        <>
        <header>
            <div className="head">
        <h1>
            Mem <img src={memes} alt="memes" /> es
        </h1>
        </div>
        </header>
        </>
    )
}