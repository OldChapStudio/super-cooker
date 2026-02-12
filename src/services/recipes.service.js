import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
  doc,
  deleteDoc,
  getDoc
} from "firebase/firestore";

import { db } from "./firebase";

const recipesRef = collection(db, "recipes");

/* GET ALL RECIPES */
export const getRecipes = async () => {
  const snapshot = await getDocs(recipesRef);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }));
};

/* ADD RECIPE */
export const addRecipe = async (recipe, user) => {
  return await addDoc(recipesRef, {
    ...recipe,
    authorId: user.id,
    authorName: user.name,
    createdAt: serverTimestamp()
  });
};


/* DELETE RECIPE */
export const deleteRecipe = async (id) => {
  const recipeRef = doc(db, "recipes", id);
  await deleteDoc(recipeRef);
};

/* GET RECIPE BY ID */
export const getRecipeById = async (id) => {
  const recipeRef = doc(db, "recipes", id);
  const snapshot = await getDoc(recipeRef);

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data()
  };
};
