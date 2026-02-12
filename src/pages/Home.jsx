import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { loginWithGoogle, logout } from "../services/auth.service";
import { getRecipes } from "../services/recipes.service";

export default function Home() {
  const { user, loading } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecipes = async () => {
      const data = await getRecipes();
      setRecipes(data);
    };
    fetchRecipes();
  }, []);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((r) =>
      r.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [recipes, search]);

  if (loading) return <div style={{ padding: 40 }}>Chargement...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* HEADER */}
        <div style={styles.header}>
          <div style={styles.logoRow}>
            <div style={styles.logo}>👨‍🍳</div>
            <h1 style={styles.appTitle}>Super Cooker</h1>
          </div>

          {!user ? (
            <button style={styles.googleButton} onClick={loginWithGoogle}>
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
                style={styles.googleIcon}
              />
              Se connecter avec Google
            </button>
          ) : (
            <div style={styles.userRow}>
              <p style={styles.welcome}>
                Bienvenue <strong>{user.displayName}</strong>
              </p>
              <button style={styles.logoutButton} onClick={logout}>
                Déconnexion
              </button>
            </div>
          )}
        </div>

        {user && (
          <>
            {/* ACTIONS */}
            <div style={styles.actionRow}>
              <button
                onClick={() => navigate("/recipe/new")}
                style={styles.addButton}
              >
                + Ajouter une recette
              </button>

              {/* SEARCH */}
              <div style={styles.searchBox}>
                🔍
                <input
                  placeholder="Rechercher une recette..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={styles.searchInput}
                />
              </div>
            </div>

            {/* GRID */}
            <div style={styles.grid}>
              {filteredRecipes.map((recipe) => (
                <div
                  key={recipe.id}
                  style={styles.card}
                  onClick={() => navigate(`/recipe/${recipe.id}`)}
                >
                  <img
                    src={
                      recipe.photo ||
                      "https://via.placeholder.com/600x400?text=Recette"
                    }
                    alt={recipe.title}
                    style={styles.image}
                  />
                  <div style={styles.cardContent}>
                    <h3 style={styles.cardTitle}>{recipe.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}


/* ================= STYLES ================= */

const styles = {
  page: {
    background: "#f7f8fa",
    minHeight: "100vh",
    padding: "60px 20px",
    fontFamily: "Poppins, sans-serif"
  },

  container: {
    maxWidth: 1200,
    margin: "0 auto"
  },

  header: {
    marginBottom: 50
  },

  logoRow: {
    display: "flex",
    alignItems: "center",
    gap: 16
  },

  logo: {
    fontSize: 40
  },

  appTitle: {
    fontSize: 42,
    fontWeight: 800,
    margin: 0,
    color: "#111"
  },

  googleButton: {
    marginTop: 30,
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "14px 22px",
    borderRadius: 16,
    border: "1px solid #e4e7ec",
    background: "white",
    cursor: "pointer",
    fontWeight: 600,
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
  },

  googleIcon: {
    width: 20
  },

  userRow: {
    marginTop: 20,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  welcome: {
    margin: 0,
    color: "#333"
  },

  logoutButton: {
    padding: "10px 16px",
    borderRadius: 12,
    border: "none",
    background: "#111",
    color: "white",
    cursor: "pointer"
  },

  actionRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 40,
    flexWrap: "wrap",
    gap: 20
  },

  addButton: {
    padding: "14px 24px",
    borderRadius: 16,
    border: "none",
    background: "#ff7a18",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(255,122,24,0.3)"
  },

  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "white",
    padding: "12px 16px",
    borderRadius: 16,
    border: "1px solid #e4e7ec",
    minWidth: 260
  },

  searchInput: {
    border: "none",
    outline: "none",
    fontSize: 14,
    width: "100%"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: 30
  },

  card: {
    background: "white",
    borderRadius: 24,
    overflow: "hidden",
    cursor: "pointer",
    boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
    transition: "0.3s ease"
  },

  image: {
    width: "100%",
    height: 220,
    objectFit: "cover"
  },

  cardContent: {
    padding: 20
  },

  cardTitle: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: "#111"
  }
};
