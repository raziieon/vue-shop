import { db } from "@/utility/firebaseConfig";
import {collection, addDoc, getDoc, getDocs, updateDoc, deleteDoc, doc} from 'firebase/firestore'


const productCollection = collection(db,'products');

export default {
    async createProduct(productData){
        const docRef=await addDoc(productCollection,productData)
        return {id:docRef.id,...productData}



    },
    async  getAllProducts(){

        const snapshot =await getDocs(productCollection)
        console.log(snapshot,"snapshot")
        return snapshot.docs.map((doc)=>({
            id:doc.id,
            ...doc.data()
        }))
    }
    ,
      async getProductById(id) {
    const docRef = doc(db, 'products', id)
    const snaphost = await getDoc(docRef)
    return { id: snaphost.id, ...snaphost.data() }
  },

  async updateProduct(id, productData) {
    const docRef = doc(db, 'products', id)
    await updateDoc(docRef, productData)
    return { id, ...productData }
  },

  async deleteProduct(id) {
    const docRef = doc(db, 'products', id)
    await deleteDoc(docRef)
  },

}