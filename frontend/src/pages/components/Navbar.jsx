import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userLogout } from "../../redux/authSlice";

function Navbar() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticate } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(userLogout());
    navigate("/loginnew");
  };

  return (
    <nav style={styles.navbar}>

      <h2 style={styles.logo}>Eventify</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Dashboard</Link>

        {isAuthenticate ? (
          <>
            <Link to="/create" style={styles.link}>Create</Link>
            <Link to="/eventlist" style={styles.link}>Events</Link>
            <Link to="/profile" style={styles.link}>Profile</Link>

            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/register" style={styles.link}>Register</Link>
            <Link to="/loginnew" style={styles.link}>Login</Link>
          </>
        )}
      </div>

    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "#0f172a",
    color: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
  },
  logo: {
    margin: 0,
    fontWeight: "600",
    letterSpacing: "1px"
  },
  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center"
  },
  link: {
    textDecoration: "none",
    color: "#e2e8f0",
    fontWeight: "500"
  },
  logoutBtn: {
    background: "#ef4444",
    border: "none",
    padding: "6px 12px",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Navbar;