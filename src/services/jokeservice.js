// add a function here for posting a new joke to database
export const postJoke = async (jokeText) => {
  const response = await fetch("http://localhost:8088/jokes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: jokeText,
      told: false,
    }),
  });

  const newJoke = response.json();

  return newJoke;
};

export const getAllJokes = () => {
  return fetch("http://localhost:8088/jokes").then((res) => res.json());
};
