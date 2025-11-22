// Import necessary components from react-router-dom and other parts of the application.
import { useNavigate, Link, useLocation } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";  // Custom hook for accessing the global state.
import { useState } from "react";
import { info } from "../info.js"
import "../index.css"

export const Demo = () => {
  // Access the global state and dispatch function using the useGlobalReducer hook.
  const { store, dispatch } = useGlobalReducer()
  const [grip, setGrip] = useState(1);

  const counter = 9

  const gripOneTemplate = () => {
    const photo = info.photos;
    var display = photo.map(onePhoto => (
      <div className="card my-3" key={photo.indexOf(onePhoto)}>
        <div className="card-header bg-white d-flex justify-content-between mx-0 px-0 ">
          <h5 className="card-tittle m-2">{onePhoto.title}</h5>
          <small className="text-muted mx-2">{onePhoto.date}</small>
        </div>
        <img className="photo" src={onePhoto.image_url} />
        <div className="card-body">
          <p className="card-text">${onePhoto.description}</p>
        </div>
      </div>
    ))
    return display
  }


  const gripAllTemplate = () => {
    const rows = [];
    const photos = info.photos;

    for (let i = 0; i < photos.length; i += 3) {
      rows.push(
        <div className="row mx-1 my-4" key={`row-${i}`}>
          {photos.slice(i, i + 3).map((onePhoto, idx) => (
            <div className="col-sm-4" key={idx}>
              <img
                className="img-fluid h-100 w-100 photoAll"
                src={onePhoto.image_url}
              />
            </div>
          ))}
        </div>
      );
    }

    return rows;
  };


  const handleGripAll = () => {
    setGrip(1)
  }

  const handleGripOne = () => {
    setGrip(0)
  }

  const handleLogout = () => {

    dispatch({ type: "LOGOUT" });
    navigate("/login");
  }


  return (
    <div className="container">
      <div className="d-flex align-items-center justify-content-center ">
        <button type="button" id="gripAll" className="btn" onClick={handleGripAll}><i className="fa-solid fa-table-cells"></i></button>
        <button type="button" id="gripOne" className="btn" onClick={handleGripOne}><i className="fa-solid fa-square"></i></button>
      </div>
      <div id="rootPrivate">
        {grip === 0 ?
          (<div className="d-flex justify-content-center" ><div className="col-sm-4"> {gripOneTemplate()}</div></div>
          ) : (<div className="container-fluid">{gripAllTemplate()}</div>)

        }
      </div>
      <div className="d-flex align-items-center justify-content-between">
        <Link to="/" className="">
          <button className="btn btn-primary">Back Landing Page</button>
        </Link>
        <button
          type="button"
          className="btn btn-danger "
          onClick={handleLogout}>

          Logout
        </button>
      </div>
    </div>
  );
};
