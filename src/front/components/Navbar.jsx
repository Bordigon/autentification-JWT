import { Link } from "react-router-dom";

export const Navbar = () => {

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">Landing page</span>
				</Link>
				<div className="ml-auto">
					<Link to="/private">
						<button className="btn btn-primary">Go private</button>
					</Link>
				</div>
			</div>
		</nav>
	);
};