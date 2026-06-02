import "./App.css";
import stevePic from "./assets/steve.png";
import { useState, useEffect } from "react";
import {
  postJoke,
  getAllJokes,
  tellJoke,
  untellJoke,
  deleteJoke,
} from "./services/jokeService.js";

export const App = () => {
  const [jokeEntry, setJokeEntry] = useState("");
  const [counter, setCounter] = useState(0);
  const [allJokes, setAllJokes] = useState([]);
  const [toldJokes, setToldJokes] = useState([]);
  const [untoldJokes, setUntoldJokes] = useState([]);
  const [toldJokesCount, setToldJokesCount] = useState(0);
  const [untoldJokesCount, setUntoldJokesCount] = useState(0);

  useEffect(() => {
    getAllJokes().then((jokesArray) => {
      setAllJokes(jokesArray);
      console.log("jokes set");
    });
  }, [counter]);

  useEffect(() => {
    const toldJokesArray = allJokes.filter((joke) => joke.told === true);
    setToldJokes(toldJokesArray);
    setToldJokesCount(toldJokesArray.length);
  }, [allJokes]);

  useEffect(() => {
    const untoldJokesArray = allJokes.filter((joke) => joke.told === false);
    setUntoldJokes(untoldJokesArray);
    setUntoldJokesCount(untoldJokesArray.length);
  }, [allJokes]);

  return (
    <>
      <div className="app-container">
        <div className="app-heading">
          <div className="app-heading-circle">
            <img className="app-logo" src={stevePic} alt="Good job Steve" />
          </div>
          <h1 className="app-heading-text">Chuckle Checklist</h1>
        </div>
        <div className="joke-add-form">
          <h2>Add Joke</h2>
          <input
            className="joke-input"
            type="text"
            placeholder="New One Liner"
            value={jokeEntry}
            onChange={(event) => {
              setJokeEntry(event.target.value);
            }}
          />
          <button
            className="joke-input-submit"
            onClick={() => {
              postJoke(jokeEntry);
              setJokeEntry("");
              setCounter(counter + 1);
            }}
          >
            Add
          </button>
        </div>
        <div className="joke-lists-container">
          <div className="joke-list-container">
            <h2>
              Untold
              <span className="untold-count">{untoldJokesCount}</span>
              <ul>
                {untoldJokes.map((joke) => {
                  return (
                    <li className="joke-list-item" key={joke.id}>
                      <p className="joke-list-item-text">{joke.text}</p>
                      <button
                        onClick={() => {
                          deleteJoke(joke.id);
                          setCounter(counter + 1);
                        }}
                      >
                        &#128465;
                      </button>
                      <button
                        onClick={() => {
                          tellJoke(joke.id);
                          setCounter(counter + 1);
                        }}
                      >
                        &#128516;
                      </button>
                    </li>
                  );
                })}
              </ul>
            </h2>
          </div>
          <div className="joke-list-container">
            <h2>
              Told
              <span className="told-count">{toldJokesCount}</span>
              <ul>
                {toldJokes.map((joke) => {
                  return (
                    <li className="joke-list-item" key={joke.id}>
                      <p className="joke-list-item-text">{joke.text}</p>
                      <button
                        onClick={() => {
                          deleteJoke(joke.id);
                          setCounter(counter + 1);
                        }}
                      >
                        &#128465;
                      </button>
                      <button
                        onClick={() => {
                          untellJoke(joke.id);
                          setCounter(counter + 1);
                        }}
                      >
                        &#128528;
                      </button>
                    </li>
                  );
                })}
              </ul>
            </h2>
          </div>
        </div>
      </div>
    </>
  );
};
