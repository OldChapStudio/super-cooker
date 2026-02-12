import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddRecipeForm({ onSubmit }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Plat");
  const [tip, setTip] = useState("");
  const [photo, setPhoto] = useState(null);

  const [cookingModes, setCookingModes] = useState([
    { type: "four", temperature: "", time: "" }
  ]);

  const addCookingMode = () => {
    setCookingModes([
      ...cookingModes,
      { type: "four", temperature: "", time: "" }
    ]);
  };

  const removeCookingMode = (index) => {
    if (cookingModes.length === 1) return;
    const updated = cookingModes.filter((_, i) => i !== index);
    setCookingModes(updated);
  };

  const updateCookingMode = (index, field, value) => {
    const updated = [...cookingModes];
    updated[index][field] = value;
    setCookingModes(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipe = {
      title,
      description,
      category,
      tip,
      cookingModes,
      photo
    };

    if (onSubmit) onSubmit(recipe);

    navigate("/");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Nouvelle recette 🍽️</h1>

        <form onSubmit={handleSubmit}>

          {/* PHOTO */}
          <label style={styles.photoBox}>
            {photo ? photo.name : "📸 Ajouter une photo"}
            <input
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: "none" }}
              onChange={(e) => setPhoto(e.target.files[0])}
            />
          </label>

          {/* TITRE */}
          <input
            style={styles.input}
            placeholder="Titre de la recette"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          {/* DESCRIPTION */}
          <textarea
            style={styles.textarea}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          {/* CATEGORIE */}
          <select
            style={styles.input}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Entrée">Entrée</option>
            <option value="Plat">Plat</option>
            <option value="Dessert">Dessert</option>
          </select>

          {/* MODES DE CUISSON */}
          <h3 style={styles.sectionTitle}>Modes de cuisson</h3>

          {cookingModes.map((mode, index) => (
            <div key={index} style={styles.cookingBlock}>

              <select
                style={styles.input}
                value={mode.type}
                onChange={(e) =>
                  updateCookingMode(index, "type", e.target.value)
                }
              >
                <option value="four">Four</option>
                <option value="eau">Eau bouillante</option>
                <option value="poele">Poêle</option>
                <option value="cuiseur">Cuiseur</option>
                <option value="vapeur">Vapeur</option>
              </select>

              {mode.type === "four" && (
                <input
                  style={styles.input}
                  type="number"
                  min="0"
                  placeholder="Température (°C)"
                  value={mode.temperature}
                  onChange={(e) =>
                    updateCookingMode(index, "temperature", e.target.value)
                  }
                />
              )}

              <input
                style={styles.input}
                type="number"
                min="0"
                placeholder="Temps de cuisson (min)"
                value={mode.time}
                onChange={(e) =>
                  updateCookingMode(index, "time", e.target.value)
                }
              />

              {cookingModes.length > 1 && (
                <button
                  type="button"
                  style={styles.removeButton}
                  onClick={() => removeCookingMode(index)}
                >
                  Supprimer
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addCookingMode}
            style={styles.secondaryButton}
          >
            ➕ Ajouter un mode
          </button>

          {/* ASTUCE */}
          <textarea
            style={styles.textarea}
            placeholder="Astuce du chef 👨‍🍳"
            value={tip}
            onChange={(e) => setTip(e.target.value)}
          />

          {/* ACTIONS */}
          <div style={styles.actions}>
            <button
              type="button"
              style={styles.cancelButton}
              onClick={() => navigate("/")}
            >
              Annuler
            </button>

            <button type="submit" style={styles.publishButton}>
              Publier
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f6fa",
    display: "flex",
    justifyContent: "center",
    padding: "40px 20px"
  },
  card: {
    background: "white",
    width: "100%",
    maxWidth: "600px",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.08)"
  },
  title: {
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "30px"
  },
  sectionTitle: {
    marginTop: "30px",
    fontSize: "18px"
  },
  input: {
    width: "100%",
    padding: "14px",
    marginTop: "15px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    fontSize: "16px",
    background: "#fff",
    color: "#000"
  },
  textarea: {
    width: "100%",
    padding: "14px",
    marginTop: "15px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    fontSize: "16px",
    background: "#fff",
    color: "#000",
    minHeight: "100px",
    resize: "vertical"
  },
  photoBox: {
    display: "block",
    padding: "40px",
    borderRadius: "16px",
    border: "2px dashed #ccc",
    textAlign: "center",
    cursor: "pointer",
    marginBottom: "20px",
    background: "#fafafa",
    fontWeight: "500"
  },
  cookingBlock: {
    marginTop: "20px",
    padding: "20px",
    borderRadius: "16px",
    background: "#fafafa"
  },
  secondaryButton: {
    marginTop: "20px",
    padding: "10px 15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    background: "white",
    cursor: "pointer"
  },
  removeButton: {
    marginTop: "10px",
    padding: "6px 10px",
    borderRadius: "8px",
    border: "none",
    background: "#eee",
    cursor: "pointer"
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px"
  },
  cancelButton: {
    padding: "14px 25px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    background: "white",
    cursor: "pointer"
  },
  publishButton: {
    padding: "14px 25px",
    borderRadius: "12px",
    border: "none",
    background: "#ff7a00",
    color: "white",
    fontWeight: "600",
    cursor: "pointer"
  }
};
