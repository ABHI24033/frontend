import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5000/api",
  baseURL: "https://family-tree-0d0t.onrender.com/api",
});


// const personId="6905b14f6c786436f6c119cc";
const personId="6908391967fcc5480aa2321d";


export async function fetchFamilyTree(rootId) {
  const res = await api.get(`/persons/tree/${personId}`);
  return res.data;
}

export async function addChildren(parentId, data) {
  try {
    const res=await api.post(`/persons/child/${parentId}`, data);
    return res;
  } catch (error) {
    console.log("Error : ",error);
  }
}
export async function addSpouse(id, data) {
  try {
    const res=await api.post(`/persons/spouse/${id}`, data);
    return res;
  } catch (error) {
    console.log("Error : ",error);
  }
}
export async function deletePerson(personId){
  try {
    const res=await api.delete(`/persons/${personId}`);
    return res;
  } catch (error) {
    console.log(error);
  }
}
