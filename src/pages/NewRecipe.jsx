import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addRecipe } from "../services/recipes.service";
import useAuth from "../hooks/useAuth";

import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../services/firebase";

export default function NewRecipe() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Plat",
    tip: ""
  });

  const [cookingModes, setCookingModes] = useState([
    { type: "four", temperature: "", time: "" }
  ]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const addCookingMode = () => {
    setCookingModes([
      ...cookingModes,
      { type: "four", temperature: "", time: "" }
    ]);
  };

  const updateCookingMode = (index, field, value) => {
    const updated = [...cookingModes];
    updated[index][field] = value;
    setCookingModes(updated);
  };

  const removeCookingMode = (index) => {
    if (cookingModes.length === 1) return;
    setCookingModes(cookingModes.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!photo || !form.title || !form.description) {
      alert("Photo, titre et description obligatoires.");
      return;
    }

    try {
      const storageRef = ref(
        storage,
        `recipes/${Date.now()}-${photo.name}`
      );

      await uploadBytes(storageRef, photo);

      const downloadURL = await getDownloadURL(storageRef);

      await addRecipe(
        {
          ...form,
          cookingModes,
          photo: downloadURL
        },
        user
      );

      navigate("/");
    } catch (err) {
      console.error("ERREUR FIREBASE :", err);
      alert("Erreur lors de l'enregistrement.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Partage ta recette 🍽️</h1>
        <p style={styles.heroSubtitle}>
          Ajoute ton plat préféré et inspire les autres
        </p>
      </div>

      <div style={styles.card}>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* PHOTO */}
          <label style={styles.photoBox}>
            {preview ? (
              <img src={preview} alt="preview" style={styles.preview} />
            ) : (
              <span style={styles.photoText}>📸 Ajouter une photo *</span>
            )}
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handlePhoto}
            />
          </label>

          {/* TITRE */}
          <input
            name="title"
            placeholder="Titre de la recette *"
            value={form.title}
            onChange={handleChange}
            style={styles.input}
          />

          {/* DESCRIPTION */}
          <textarea
            name="description"
            placeholder="Description *"
            value={form.description}
            onChange={handleChange}
            rows={4}
            style={styles.textarea}
          />

          {/* CATEGORIE */}
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="Entrée">Entrée</option>
            <option value="Plat">Plat</option>
            <option value="Dessert">Dessert</option>
          </select>

          {/* CUISSON */}
          <h3 style={styles.sectionTitle}>Modes de cuisson</h3>

          {cookingModes.map((mode, index) => (
            <div key={index} style={styles.cookingCard}>
              <select
                value={mode.type}
                onChange={(e) =>
                  updateCookingMode(index, "type", e.target.value)
                }
                style={styles.input}
              >
                <option value="four">Four</option>
                <option value="eau">Eau bouillante</option>
                <option value="poele">Poêle</option>
                <option value="cuiseur">Cuiseur</option>
                <option value="vapeur">Vapeur</option>
              </select>

              {mode.type === "four" && (
                <input
                  type="number"
                  placeholder="Température (°C)"
                  value={mode.temperature}
                  onChange={(e) =>
                    updateCookingMode(index, "temperature", e.target.value)
                  }
                  style={styles.input}
                />
              )}

              <input
                type="number"
                placeholder="Temps de cuisson (min)"
                value={mode.time}
                onChange={(e) =>
                  updateCookingMode(index, "time", e.target.value)
                }
                style={styles.input}
              />

              {cookingModes.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeCookingMode(index)}
                  style={styles.deleteButton}
                >
                  Supprimer
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addCookingMode}
            style={styles.addButton}
          >
            + Ajouter un mode
          </button>

          {/* ASTUCE */}
          <textarea
            name="tip"
            placeholder="Astuce du chef 👨‍🍳"
            value={form.tip}
            onChange={handleChange}
            rows={3}
            style={styles.textarea}
          />

          {/* ACTIONS */}
          <div style={styles.actions}>
            <button
              type="button"
              onClick={() => navigate("/")}
              style={styles.cancel}
            >
              Annuler
            </button>

            <button type="submit" style={styles.publish}>
              Publier la recette
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    background: "#f3f5f8",
    minHeight: "100vh",
    fontFamily: "Inter, sans-serif"
  },

  hero: {
    background: "linear-gradient(135deg,#ff7a18,#ffb347)",
    padding: "60px 20px 100px",
    textAlign: "center",
    color: "white"
  },

  heroTitle: { fontSize: "34px", margin: 0 },
  heroSubtitle: { marginTop: 10, opacity: 0.9 },

  card: {
    maxWidth: 720,
    margin: "-70px auto 60px",
    background: "white",
    borderRadius: 24,
    padding: 40,
    boxShadow: "0 30px 70px rgba(0,0,0,0.08)"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: 22
  },

  photoBox: {
    border: "2px dashed #dcdcdc",
    borderRadius: 18,
    padding: 30,
    textAlign: "center",
    cursor: "pointer",
    background: "#fafafa"
  },

  photoText: { color: "#777", fontWeight: 500 },

  preview: {
    width: "100%",
    borderRadius: 14
  },

  input: {
    padding: "14px 16px",
    borderRadius: 14,
    border: "1px solid #e4e7ec",
    fontSize: 15,
    background: "#ffffff",
    color: "#222"
  },

  textarea: {
    padding: "14px 16px",
    borderRadius: 14,
    border: "1px solid #e4e7ec",
    fontSize: 15,
    background: "#ffffff",
    color: "#222",
    resize: "vertical"
  },

  sectionTitle: {
    marginTop: 10,
    fontWeight: 600
  },

  cookingCard: {
    background: "#f9fafb",
    padding: 20,
    borderRadius: 16,
    display: "flex",
    flexDirection: "column",
    gap: 12
  },

  deleteButton: {
    background: "#ffecec",
    border: "none",
    padding: 10,
    borderRadius: 10,
    color: "#c30000",
    fontWeight: 600,
    cursor: "pointer"
  },

  addButton: {
    padding: 12,
    borderRadius: 12,
    border: "1px dashed #ccc",
    background: "#ffffff",
    fontWeight: 600,
    cursor: "pointer"
  },

  actions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20
  },

  cancel: {
    padding: "14px 26px",
    borderRadius: 12,
    border: "1px solid #d0d5dd",
    background: "#ffffff",
    color: "#333",
    fontWeight: 500,
    cursor: "pointer"
  },

  publish: {
    padding: "14px 30px",
    borderRadius: 14,
    border: "none",
    background: "#ff7a18",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(255,122,24,0.3)"
  }
};
