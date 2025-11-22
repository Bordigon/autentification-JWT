import React, { useEffect } from "react"
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import Button from "../components/commons/Button.jsx"
import { useNavigate, Link } from "react-router-dom";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	return (
		<div className="text-center mt-5">
			<h1 className="display-4">Hello Rigo!!</h1>
			<p className="lead">
				<img src={rigoImageUrl} className="img-fluid rounded-circle mb-3" alt="Rigo Baby" />
			</p>
			<div className="alert alert-info">
				{store.message ? (
					<span>{store.message}</span>
				) : (
					<div>
						<Link type="button" className="btn btn-primary m-2" to="/register">Registrarse</Link>
						<Link type="button" className="btn btn-primary m-2" to="/login">Iniciar sesion</Link>
					</div>
				)}
			</div>
		</div>
	);
}; 