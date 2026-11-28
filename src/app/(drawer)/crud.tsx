import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { initializeApp } from "firebase/app";

import {
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  setDoc,
  updateDoc
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA65biCMFxVIe0zsQpn2XaFQwp-0z45jMk",
  authDomain: "tecnozilla.firebaseapp.com",
  projectId: "tecnozilla",
  storageBucket: "tecnozilla.firebasestorage.app",
  messagingSenderId: "80119657524",
  appId: "1:80119657524:web:ce0cb226b67894abbb0661",
  measurementId: "G-DW6XPCQHGM"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };
export default function Crud() {
  const [codigo, setCod] = useState<string>("");
  const [nombre, setNom] = useState<string>("");
  const [marca, setMarca] = useState<string>("");
  const [categoria, setCat] = useState<string>("");
  const [precio, setPre] = useState<string>("");
  const [stock, setStock] = useState<string>("");
  const [producInfo, setProdInfo] = useState<any | undefined>(null);


  const Create = async () => {
    try {
      await setDoc(doc(db, "productos", codigo.trim()), {
        codigo: codigo.trim(),
        nombre: nombre,
        marca: marca,
        categoria: categoria,
        precio: precio,
        stock: stock
      });
      setCod("");
      setNom("");
      setMarca("");
      setCat("");
      setPre("");
      setStock("");
    } catch (error: any) {
      console.log("Error al crear Documento", error);
    }
  }


  const Read = async () => {
    try {
      const docRef = doc(db, "productos", codigo.trim());
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        console.log("Documento encontrado", docSnap.data());
        setProdInfo(docSnap.data());
        setNom(docSnap.data().nombre ?? "");
        setMarca(docSnap.data().marca ?? "");
        setCat(docSnap.data().categoria ?? "");
        setPre(docSnap.data().precio ?? "");
        setStock(docSnap.data().stock ?? "");
      } else {
        console.log("No encontrado");
      }
    } catch (error: any) {
      console.log("Error en leer documento", error);
    }

  }

  const Update = async () => {
    const id = codigo.trim();
    if (!id || !nombre.trim() || !marca.trim() ||
      !categoria.trim() || !precio.trim() || !stock.trim()) {
      alert("Completa todos los campos");
      return;
    }
    const datosActualizados = {
      nombre: nombre.trim(),
      marca: marca.trim(),
      categoria: categoria.trim(),
      precio: precio.trim(),
      stock: stock.trim(),
    };

    try {
      await updateDoc(doc(db, "productos", id), datosActualizados);
      setProdInfo({ codigo: id, ...datosActualizados });
      alert("Producto Actualizado");
    } catch (error) {
      console.log("Error al actualizar", error);
      alert("No se pudo actualizar, verifica el codigo");
    }
  }

  const Delete = async () => {
    try {
      await deleteDoc(doc(db, "productos", codigo.trim()));
      setProdInfo(null);
      setCod("");
      alert("Producto Eliminado");

    } catch (error: any) {
      console.log("Error al Eliminar", error);
    }
  }

  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.container}>
        <Text style={styles.titulo}>TECNOZILLA PRODUCTOS</Text>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder='Codigo'
            style={styles.input}
            keyboardType='numeric'
            onChangeText={(text) => setCod(text)}
            value={codigo}
          >
          </TextInput>
        </View>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder='Nombre'
            style={styles.input}
            onChangeText={(text) => setNom(text)}
            value={nombre}
          >
          </TextInput>
        </View>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder='Marca'
            style={styles.input}
            onChangeText={(text) => setMarca(text)}
            value={marca}
          >
          </TextInput>
        </View>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder='Categoria'
            style={styles.input}
            onChangeText={(text) => setCat(text)}
            value={categoria}
          >
          </TextInput>
        </View>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder='Precio'
            style={styles.input}
            onChangeText={(text) => setPre(text)}
            value={precio}
          >
          </TextInput>
        </View>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder='Stock'
            style={styles.input}
            onChangeText={(text) => setStock(text)}
            value={stock}
          >
          </TextInput>
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={Create}>
            <Text style={{ color: '#7893df' }}>CREATE</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={Read}>
            <Text style={{ color: '#7893df' }}>READ</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={Update}>
            <Text style={{ color: '#7893df' }}>UPDATE</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={Delete}>
            <Text style={{ color: '#7893df' }}>DELETE</Text>
          </TouchableOpacity>
        </View>

        {producInfo && (
          <View style={styles.card}>
            <Text style={styles.cardNombre}>{producInfo.nombre}</Text>
            <Text style={styles.cardTexto}>Código: {producInfo.codigo}</Text>
            <Text style={styles.cardTexto}>Marca: {producInfo.marca}</Text>
            <Text style={styles.cardTexto}>Categoría: {producInfo.categoria}</Text>
            <Text style={styles.cardTexto}>Precio: S/ {producInfo.precio}</Text>
            <Text style={styles.cardTexto}>Stock: {producInfo.stock}</Text>
          </View>
        )}

      </View>
    </ScrollView>
  )
}


const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#3b3a3a',
  },
  container: {
    flex: 1,
    backgroundColor: '#3b3a3a',
    padding: 10,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 28,
    color: '#7893df',
  },
  inputContainer: {
    marginTop: 20,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 50,
  },
  button: {
    backgroundColor: '#000000',
    padding: 20,
    borderRadius: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
  },
  cardNombre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'darkblue',
    marginBottom: 10,
  },
  cardTexto: {
    fontSize: 18,
    color: '#333',
    marginBottom: 5,
  },

});
