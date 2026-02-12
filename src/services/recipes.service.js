import { collection, addDoc, getDocs, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

const recipesRef = collection(db, "recipes");

export const getRecipes = async () => {
  const snapshot = await getDocs(recipesRef);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const addRecipe = async (recipe, user) => {
  return await addDoc(recipesRef, {
    ...recipe,
    authorId: user.uid,
    authorName: user.displayName,
    createdAt: serverTimestamp()
  });
};
