import "./App.css"
import stevePic from "./assets/steve.png"
import { useState, useEffect } from "react"
import { postJoke, getAllJokes } from "./services/jokeService.js"

export const App = () => {
  const [jokeEntry, setJokeEntry] = useState("")
  const [allJokes, setAllJokes] = useState([])
  const [toldJokes, setToldJokes] = useState([])
  const [untoldJokes, setUntoldJokes] = useState([])
  
  useEffect(() => {
    getAllJokes().then(jokesArray => {setAllJokes(jokesArray)
      console.log("jokes set")
    })
  }, [])

  useEffect(() => {
    const toldJokesArray = allJokes.filter(joke => joke.told === true)
    setToldJokes(toldJokesArray)
  }, [allJokes])

  useEffect(() => {
    const untoldJokesArray = allJokes.filter(joke => joke.told === false)
    setUntoldJokes(untoldJokesArray)
  }, [allJokes])


  return <>
          <div className="app-heading">
            <div className="app-heading-circle">
              <img className="app-logo" src={stevePic} alt="Good job Steve" />
            </div>
            <h1 className="app-heading-text">Header</h1>
          </div>
          <div className="joke-add-form">
            <input
              className="joke-input"
              type="text"
              placeholder="New One Liner"
              value={jokeEntry}
              onChange={(event) => {
                setJokeEntry(event.target.value)
              }}
            />
            <button className="joke-input-submit" onClick={() => {
              postJoke(jokeEntry)
              setJokeEntry("")
              }}>Har Har!</button>
          </div>

        </>
}
