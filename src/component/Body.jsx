import React, { useState, useEffect } from "react";
import Nav from "./Nav";
//import "./body.css";
const Body = () => {
  const [Loader, setLoader] = useState(false);
  const [user, setuser] = useState(null);
  const [City, setCity] = useState("");
  function handleSearch(e) {
    e.preventDefault();
    setLoader(true);
    if(!City){
      alert("Please enter a city name");
      setLoader(false);
      return;
    }
    fetch(
      `https://api.weatherapi.com/v1/current.json?key=7f3e8642162b4ce3b8f121109262604&query=${City}&api=no`,
    )
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setuser(data);
        setLoader(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoader(false);
      });
  }

  return (
    <div className="container-fluid bg-primary" style={{ height: "70vh", width: "30vw" , backgroundImage: "url(pic.html)" , backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="row">
        <div className="col-12">
      <div className="upperbox">
      <div className="title"><h1>Weather App</h1></div>
      <br />
      <br />
      <div className="searchbar"><nav>
        <div className="container-fluid">
          <form className="d-flex" role="search">
            <input
              value={City}
              onChange={(e) => setCity(e.target.value)}
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" style={{borderColor: "white", color: "white" }} onClick={handleSearch} >
              Search
            </button>
          </form>
        </div>
      </nav>
      </div>
      </div>
      <div className="result">
      {Loader ? (
       <div className="loading">
         <h1>Loading...</h1>
       </div>
      ) : (
        <div className="result2">
          {user && (
            <div className="location">
              <h2>
                {user.location.name}, {user.location.country}    
                  :Location
              </h2>
              </div>
          )}
          {user && (
            <div className="weather">
              <h1>Temperature: {user.current.temp_c}°C</h1>
              <p>{user.current.condition.text}</p>
            </div>
          )}
        </div>
      )}
      </div>
      </div>
      </div>
    </div>
  );
};

export default Body;
