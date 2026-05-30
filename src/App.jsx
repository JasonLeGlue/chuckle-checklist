import "./App.css"
import { useState, useEffect } from "react"

export const App = () => {
  const [jokeEntry, setJokeEntry] = useState("Enter joke here: ")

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

        </>
}
