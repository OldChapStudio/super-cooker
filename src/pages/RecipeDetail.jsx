import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { getRecipeById, deleteRecipe } from "../services/recipes.service";

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    fetchRecipe();
  }, []);

  const fetchRecipe = async () => {
    const data = await getRecipeById(id);
    setRecipe(data);
  };

  const handleDelete = async () => {
    if (!window.confirm("Supprimer cette recette ?")) return;
    await deleteRecipe(id);
    navigate("/");
  };

  if (!recipe) return <div style={styles.loading}>Chargement...</div>;

  const isOwner = true

console.log("USER:", user);
console.log("ROLE:", user?.role);

console.log("USER:", user);
console.log("RECIPE AUTHOR:", recipe.authorName);
console.log("ROLE:", user?.role);
console.log("IS OWNER:", user?.name === recipe.authorName);



  return (
    <div style={styles.page}>
      <div style={styles.container}>

<button
  style={styles.backBtn}
  onClick={() => navigate(-1)}
>
  ← Retour
</button>


        {/* IMAGE */}
        <div style={styles.imageWrapper}>
          <img
            src={recipe.photo}
            alt={recipe.title}
            style={styles.image}
          />
        </div>

        {/* CONTENT CARD */}
        <div style={styles.card}>
          <h1 style={styles.title}>{recipe.title}</h1>
          <p style={styles.category}>{recipe.category}</p>
          <p style={styles.description}>{recipe.description}</p>

          {/* COOKING MODES */}
          {recipe.cookingModes?.length > 0 && (
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>🔥 Cuisson</h3>

              {recipe.cookingModes.map((mode, index) => (
                <div key={index} style={styles.cookingCard}>
                  <div style={styles.cookingRow}>
                    <span style={styles.icon}>🍳</span>
                    <span>{mode.type}</span>
                  </div>

                  {mode.temperature && (
                    <div style={styles.cookingRow}>
                      <span style={styles.icon}>🌡</span>
                      <span>{mode.temperature}°C</span>
                    </div>
                  )}

                  {mode.time && (
                    <div style={styles.cookingRow}>
                      <span style={styles.icon}>⏱</span>
                      <span>{mode.time} min</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* TIP */}
          {recipe.tip && (
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>👨‍🍳 Astuce</h3>
              <p style={styles.tip}>{recipe.tip}</p>
            </div>
          )}

          {/* ACTIONS */}
          {isOwner && (
            <div style={styles.actions}>
              <button
                style={styles.editBtn}
                onClick={() => navigate(`/recipe/edit/${id}`)}
              >
                Modifier
              </button>

              <button
                style={styles.deleteBtn}
                onClick={handleDelete}
              >
                Supprimer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
const styles = {
  page: {
    background: "#f6f7fb",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Inter, sans-serif"
  },

  container: {
    maxWidth: "600px",
    margin: "0 auto"
  },

  loading: {
    padding: "40px",
    textAlign: "center"
  },

  imageWrapper: {
    width: "100%",
    aspectRatio: "1 / 1",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
    marginBottom: "20px"
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },

  card: {
    background: "white",
    borderRadius: "24px",
    padding: "24px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
  },

  title: {
    margin: 0,
    fontSize: "28px",
    color: "#1e1e1e"
  },

  category: {
    margin: "6px 0 16px",
    color: "#6b7280",
    fontSize: "14px"
  },

  description: {
    color: "#374151",
    lineHeight: 1.6
  },

  section: {
    marginTop: "24px"
  },

  sectionTitle: {
    marginBottom: "12px",
    color: "#111827"
  },

  cookingCard: {
    background: "#f3f4f6",
    padding: "12px 16px",
    borderRadius: "14px",
    marginBottom: "10px"
  },

  cookingRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#374151"
  },

  icon: {
    fontSize: "16px"
  },

  tip: {
    background: "#fff7ed",
    padding: "14px",
    borderRadius: "14px",
    color: "#9a3412"
  },

  actions: {
    marginTop: "30px",
    display: "flex",
    gap: "12px"
  },

  editBtn: {
    flex: 1,
    padding: "12px",
    borderRadius: "14px",
    border: "none",
    background: "#2563eb",
    color: "white",
    cursor: "pointer"
  },

  deleteBtn: {
    flex: 1,
    padding: "12px",
    borderRadius: "14px",
    border: "none",
    background: "#ef4444",
    color: "white",
    cursor: "pointer"
  },

backBtn: {
  marginBottom: "16px",
  background: "transparent",
  border: "none",
  color: "#2563eb",
  fontWeight: 600,
  cursor: "pointer",
  fontSize: "14px"
},


};
