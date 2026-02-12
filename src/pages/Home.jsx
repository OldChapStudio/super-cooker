import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { getRecipes } from "../services/recipes.service";

export default function Home() {
  const { user, login, logout } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [code, setCode] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const navigate = useNavigate();

  useEffect(() => {
    if (user) fetchRecipes();
  }, [user]);

  const fetchRecipes = async () => {
    const data = await getRecipes();
    setRecipes(data);
  };

  const handleLogin = () => {
    const success = login(code);
    if (!success) alert("Code incorrect");
  };

  /* ================= LOGIN ================= */

  if (!user) {
    return (
      <div style={styles.loginPage}>
        <div style={styles.loginCard}>
          <div style={styles.logo}>🍳</div>
          <h1 style={styles.appTitle}>Super Cooker</h1>

          <input
            type="password"
            placeholder="Code d’accès"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={styles.codeInput}
          />

          <button onClick={handleLogin} style={styles.loginButton}>
            Se connecter
          </button>
        </div>
      </div>
    );
  }

  /* ================= FILTRAGE ================= */

  const filteredRecipes = recipes
    .filter((r) =>
      r.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((r) =>
      filter === "all" ? true : r.authorName === filter
    );

  /* ================= APP ================= */

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* HEADER */}
       <div style={styles.header}>
  <div>
    <h1 style={styles.title}>Super Cooker</h1>
    <p style={styles.subtitle}>Bonjour {user.name}</p>
  </div>

  <div style={styles.headerActions}>
    {user.role === "admin" && (
      <span style={styles.adminBadge}>ADMIN</span>
    )}

    <button
      onClick={() => navigate("/recipe/new")}
      style={styles.addButton}
    >
      ＋
    </button>
  </div>
</div>


        {/* SEARCH */}
        <input
          type="text"
          placeholder="🔎 Rechercher une recette..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />

        {/* FILTER */}
        <div style={styles.filterRow}>
          <button style={styles.filterBtn} onClick={() => setFilter("all")}>Toutes</button>
          <button style={styles.filterBtn} onClick={() => setFilter("PA")}>PA</button>
          <button style={styles.filterBtn} onClick={() => setFilter("Mélanie")}>Mélanie</button>
          <button style={styles.filterBtn} onClick={() => setFilter("Maman")}>Maman</button>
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
                src={recipe.photo}
                alt={recipe.title}
                style={styles.image}
              />
              <div style={styles.cardTitle}>
                {recipe.title}
              </div>
            </div>
          ))}
        </div>
      </div>

  

      {/* LOGOUT */}
      <button onClick={logout} style={styles.logout}>
        Déconnexion
      </button>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  /* PAGE */

page: {
  background: "#f6f7fb",
  minHeight: "100vh",
  fontFamily: "Inter, sans-serif",
  paddingBottom: "120px",
  position: "relative",   // IMPORTANT
  maxWidth: "480px",
  margin: "0 auto"
},


container: {
  padding: "20px"
},


  /* ================= LOGIN ================= */

  loginPage: {
    background: "#f6f7fb",
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  loginCard: {
    background: "white",
    padding: "40px",
    borderRadius: "24px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
    textAlign: "center",
    width: "90%",
    maxWidth: "380px"
  },

  logo: {
    fontSize: "60px"
  },

  appTitle: {
    margin: "10px 0 30px",
    color: "#1e1e1e",
    fontWeight: 700
  },

  codeInput: {
    width: "100%",
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid #e4e7ec",
    marginBottom: "20px",
    boxSizing: "border-box",
    fontSize: "15px"
  },

  loginButton: {
    width: "100%",
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    background: "#ff7a18",
    color: "white",
    fontWeight: 600,
    fontSize: "15px",
    cursor: "pointer"
  },

  /* ================= HEADER ================= */

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },

  title: {
    margin: 0,
    fontSize: "26px",
    fontWeight: 700,
    color: "#1e1e1e"
  },

  subtitle: {
    margin: 0,
    color: "#6b7280",
    fontSize: "14px"
  },

  adminBadge: {
    background: "#2563EB",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: 600
  },

  /* ================= SEARCH ================= */

  search: {
    width: "100%",
    padding: "14px 18px",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    marginBottom: "16px",
    boxSizing: "border-box",
    fontSize: "15px",
    background: "white"
  },

  /* ================= FILTER ================= */

  filterRow: {
    display: "flex",
    gap: "10px",
    overflowX: "auto",
    marginBottom: "20px",
    paddingBottom: "4px"
  },

  filterBtn: {
    padding: "8px 16px",
    borderRadius: "20px",
    border: "none",
    background: "#e5e7eb",
    color: "#1e1e1e",
    fontWeight: 500,
    cursor: "pointer",
    whiteSpace: "nowrap"
  },

  /* ================= GRID ================= */

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: "18px"
  },

  card: {
    background: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.15s ease"
  },

  image: {
    width: "100%",
    height: "160px",
    objectFit: "cover"
  },

  cardTitle: {
    padding: "14px 16px",
    fontWeight: 600,
    fontSize: "15px",
    color: "#1e1e1e"
  },

  /* ================= FLOATING BUTTON ================= */

headerActions: {
  display: "flex",
  alignItems: "center",
  gap: "12px"
},

addButton: {
  width: "44px",
  height: "44px",
  borderRadius: "12px",
  border: "none",
  background: "#ff7a18",
  color: "white",
  fontSize: "22px",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 6px 18px rgba(255,122,24,0.35)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
},


  /* ================= LOGOUT ================= */

  logout: {
    position: "fixed",
    bottom: "20px",
    left: "20px",
    background: "transparent",
    border: "none",
    color: "#6b7280",
    fontSize: "14px",
    cursor: "pointer"
  }
};
