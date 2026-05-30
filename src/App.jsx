import "./App.css"
import { useState } from "react"
import { postJoke } from "./services/jokeService.js"

export const App = () => {
  const [jokeEntry, setJokeEntry] = useState("")

  return <>
          <div className="app-heading">
            <h1 className="app-heading-text">Header</h1>
          </div>
          <input
             className=""
             type="text"
             placeholder="New One Liner"
             onChange={(event) => {
              setJokeEntry(event.target.value)
              console.log(event)
              console.log(jokeEntry)
            }}
          />
          <button onClick={() => {postJoke(jokeEntry)}}>Har Har!</button>

        </>
}
