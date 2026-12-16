import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/fes-logo.png";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

const Nav = ({ setSearchData, setLoading }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

  async function handleSubmit(formData) {
    const query = formData.get("serchInput");
    setSearchTerm(query); // remember it so the reset restores it
    fetchMovies(query);
    if (location.pathname !== "/") {
      //this is for when doing a search
      navigate("/");
    }
  }

  async function fetchMovies(query) {
    try {
      setLoading(true);

      const { data } = await axios.get(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`,
      );

      setSearchData({
        results: data.Search || [], //empty array needed in case no movies found
        query: query,
      });
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }
  }

  useEffect(() => {
    //will load Avengers movies on mount by passing Avengers through fetchMovies
    fetchMovies("Avengers");
  }, []);

  return (
    <nav className="nav">
      <div className="logo">
        <img src={logo} alt="" className="logo__img" />
        <div className="logo__title">
          <span>Simplified</span> Flix
        </div>
      </div>
      <div className="search__container" />
      <form action={handleSubmit} className="search-form">
        <input
          className="search-form__input"
          type="text"
          name="serchInput"
          placeholder="Search for a movie..."
        />
      </form>
    </nav>
  );
};

export default Nav;
