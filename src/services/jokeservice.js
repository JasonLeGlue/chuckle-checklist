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

export const tellJoke = async (key) => {
  await fetch(`http://localhost:8088/jokes/${key}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      told: true,
    }),
  });
};
export const untellJoke = async (key) => {
  await fetch(`http://localhost:8088/jokes/${key}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      told: false,
    }),
  });
};

export const deleteJoke = async (key) => {
  await fetch(`http://localhost:8088/jokes/${key}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
};
