import React, { useState, useEffect } from "react";
import { gql } from "@apollo/client";

import { useLazyQuery, useMutation, useQuery } from "@apollo/client/react";

const QUERY_ALL_USERS = gql`
  query getAllUsers {
    users {
      id
      name
      age
      username
    }
  }
`;

const QUERY_ALL_MOVIES = gql`
  query allMovies {
    movies {
      id
      name
      yearOfPublication
      isInTheaters
    }
  }
`;

const GET_MOVIE_BY_NAME = gql`
  query Movie($name: String!) {
    eachMovie(name: $name) {
      name
      yearOfPublication
    }
  }
`;

const CREATE_USER_QUERY = gql`
  mutation createUser($createUserInput: CreateUserInput!) {
    createUser(input: $createUserInput) {
      name
      id
    }
  }
`;

const DisplayData = () => {
  // Fetch users immediately

  // State to store movies
  const [movies, setMovies] = useState([]);
  const [users, setUsers] = useState([]);
  const [searchedMovie, setSearchedMovie] = useState("");

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [age, setAge] = useState(0);
  const [nationality, setNationality] = useState("");

  const [createUserData, setCreateUserData] = useState({
    name: "",
    username: "",
    age: 0,
    nationality: "",
  });

  // Lazy query for movies
  const [getUsersData, { loading, error, data , refetch}] =
    useLazyQuery(QUERY_ALL_USERS);
  const [
    getMoviesData,
    { loading: loadMovies, error: moviesErr, data: movieData },
  ] = useLazyQuery(QUERY_ALL_MOVIES);

  const [getMovieByName, { data: eachMovie, error: movieErr }] =
    useLazyQuery(GET_MOVIE_BY_NAME);

  const [createNewUser] = useMutation(CREATE_USER_QUERY);

  const handleSearch = () => {
    if (searchedMovie !== "") {
      getMovieByName({
        variables: { name: searchedMovie }, // you can replace with a state variable
      });
    }
  };

  const handleCreateUser = () => {
    createNewUser({
      variables: {
        createUserInput: { name, username, age: 25, nationality },
      },
    });

    refetch()
  };

  if (eachMovie) {
    console.log("Each Movie:", eachMovie);
  }

  // When movieData changes, store it in state
  useEffect(() => {
    if (movieData?.movies) {
      setMovies(movieData.movies);
    }

    if (data?.users) {
      setUsers(data.users);
    }
  }, [movieData, data]);

  if (loading) return <h1>Users are Loading....</h1>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Name.."
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Username.."
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age.."
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Nationality.."
          onChange={(e) => setNationality(e.target.value.toUpperCase())}
        />
        <button onClick={handleCreateUser}>Create User</button>
      </div>
      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Revenant"
          onChange={(event) => setSearchedMovie(event.target.value)}
        />
        <button onClick={handleSearch}>Get Movie</button>
      </div>
      {eachMovie?.eachMovie && (
        <div>
          <h5>Movie: {eachMovie.eachMovie.name}</h5>
          <p>Year: {eachMovie.eachMovie.yearOfPublication}</p>
        </div>
      )}
      {eachMovie?.eachMovie === null && <p>Enter Correct Input</p>}

      <h1>List of Users</h1>
      <button onClick={() => getUsersData()}>Get Users</button>
      <div>
        {users.map((user) => (
          <div
            key={user.id}
            style={{ border: "1px solid #000", margin: "5px", padding: "5px" }}
          >
            <h5>Name: {user.name}</h5>
            <p>Age: {user.age}</p>
            <p>Username: {user.username}</p>
          </div>
        ))}
      </div>

      <hr />
      <h1>Movies</h1>
      <button onClick={() => getMoviesData()}>Get Movie data</button>

      {loadMovies && <p>Loading movies...</p>}
      {moviesErr && <p>Error: {moviesErr.message}</p>}

      <div>
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{ border: "1px solid #000", margin: "5px", padding: "5px" }}
          >
            <h5>Name: {movie.name}</h5>
            <p>Year: {movie.yearOfPublication}</p>
            <p>In Theaters: {movie.isInTheaters ? "Yes" : "No"}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DisplayData;
