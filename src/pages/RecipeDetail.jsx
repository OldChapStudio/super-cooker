import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, deleteDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import useAuth from "../hooks/useAuth";

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const docRef = doc(db, "recipes", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setRecipe({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (error) {
        console.error("Erreur récupération recette:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) return <div style={{ padding: 40 }}>Chargement...</div>;
  if (!recipe) return <div style={{ padding: 40 }}>Recette introuvable</div>;

  const isOwner = user && user.uid === recipe.authorId;

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Supprimer cette recette ?");
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "recipes", recipe.id));
      navigate("/");
    } catch (error) {
      console.error("Erreur suppression :", error);
      alert("Erreur lors de la suppression.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Retour */}
        <button onClick={() => navigate("/")} style={styles.back}>
          ← Retour aux recettes
        </button>

        {/* PHOTO */}
        {recipe.photo && (
          <img
            src={recipe.photo}
            alt={recipe.title}
            style={styles.image}
          />
        )}

        {/* TITRE */}
        <h1 style={styles.title}>{recipe.title}</h1>

        {/* META */}
        <p style={styles.meta}>{recipe.category}</p>

        {/* DESCRIPTION */}
        <p style={styles.description}>{recipe.description}</p>

        {/* ASTUCE */}
        {recipe.tip && (
          <div style={styles.tipBox}>
            <strong>Astuce du chef 👨‍🍳</strong>
            <p>{recipe.tip}</p>
          </div>
        )}

        {/* CUISSON */}
        {recipe.cookingModes && recipe.cookingModes.length > 0 && (
          <div style={{ marginTop: 30 }}>
            <h3>Modes de cuisson</h3>
            {recipe.cookingModes.map((mode, index) => (
              <div key={index} style={styles.cookingCard}>
                <p><strong>Type :</strong> {mode.type}</p>
                {mode.temperature && (
                  <p><strong>Température :</strong> {mode.temperature}°C</p>
                )}
                <p><strong>Temps :</strong> {mode.time} min</p>
              </div>
            ))}
          </div>
        )}

        {/* OWNER ACTIONS */}
        {isOwner && (
          <div style={styles.actions}>
            <button
              onClick={() => navigate(`/recipe/edit/${recipe.id}`)}
              style={styles.editButton}
            >
              Modifier
            </button>

            <button
              onClick={handleDelete}
              style={styles.deleteButton}
            >
              Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#f3f5f8",
    minHeight: "100vh",
    padding: "2rem"
  },

  card: {
    maxWidth: 800,
    margin: "auto",
    background: "white",
    borderRadius: 24,
    padding: 40,
    boxShadow: "0 30px 70px rgba(0,0,0,0.08)"
  },

  back: {
    background: "transparent",
    border: "none",
    color: "#ff7a18",
    fontWeight: 600,
    cursor: "pointer",
    marginBottom: 20
  },

  image: {
    width: "100%",
    borderRadius: 18,
    marginBottom: 25,
    objectFit: "cover"
  },

  title: {
    fontSize: 32,
    marginBottom: 8,
    color: "#222"
  },

  meta: {
    color: "#666",
    marginBottom: 20
  },

  description: {
    lineHeight: 1.6,
    color: "#333"
  },

  tipBox: {
    marginTop: 30,
    padding: 20,
    background: "#f9fafb",
    borderRadius: 16
  },

  cookingCard: {
    background: "#f9fafb",
    padding: 16,
    borderRadius: 12,
    marginTop: 12
  },

  actions: {
    marginTop: 40,
    display: "flex",
    gap: 15
  },

  editButton: {
    padding: "12px 24px",
    borderRadius: 14,
    border: "1px solid #e4e7ec",
    background: "white",
    fontWeight: 600,
    cursor: "pointer",
    color: "#333"
  },

  deleteButton: {
    padding: "12px 24px",
    borderRadius: 14,
    border: "none",
    background: "#ff7a18",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(255,122,24,0.3)"
  }
};
