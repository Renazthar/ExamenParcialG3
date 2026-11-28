import { router } from 'expo-router';
import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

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
const auth = getAuth(app);


export default function login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  const handleSignin = async () => {
    setLoading(true);

    await
      signInWithEmailAndPassword(auth, email.trim(), password).then(() => {
        alert("Acceso Correcto.. Muy bien");
        router.replace("/inicio");
      })
        .catch((err) => {
          alert(err.message);
        })
        .finally(() => {
          setLoading(false);
        });

  };

  const handleSignup = async () => {
    if (!email.trim() || !password) {
      alert("Completa el correo y la contraseña");
      return;
    }
    setLoading(true);
    await createUserWithEmailAndPassword(auth, email.trim(), password).then(() => {
      alert("Cuenta creada correctamente");
      router.replace("/inicio");
    })
      .catch((err) => {
        alert(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleForgot = async () => {
    if (!email.trim()) {
      alert("Escribe tu correo para enviarte el enlace");
      return;
    }
    await sendPasswordResetEmail(auth, email.trim()).then(() => {
      alert("Te enviamos un correo para restablecer tu contraseña");
    })
      .catch((err) => {
        alert(err.message);
      });
  };

  const handleLogout = async () => {
    await signOut(auth).then(() => {
      setEmail("");
      setPassword("");
    })
      .catch((err) => {
        alert(err.message);
      });
  };

  if (user) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Desloguearse</Text>
        </TouchableOpacity>
        <Image
          source={require('../../../assets/images/tecnozilla.png')}
          style={styles.logoImage}
          resizeMode="cover"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.loginHeader}>
        <Text style={{ fontSize: 24, fontWeight: 'bold',color:'white' }}>Ingresa aqui</Text>
      </View>

      <View style={styles.loginContainer}>
        <View style={styles.emailContainer}>
          <Text style={styles.emailText}>Email:</Text>
          <TextInput
            placeholder='Coloca tu Correo Electronico'
            style={styles.emailInput}
            keyboardType='email-address'
            autoCapitalize='none'
            onChangeText={(text) => setEmail(text)}
            value={email}
          >
          </TextInput>
        </View>
        <View style={styles.passwordContainer}>
          <Text style={styles.passwordText}>Contraseña:</Text>
          <TextInput
            placeholder='Coloca tu Contraseña'
            style={styles.passwordInput}
            secureTextEntry={true}
            onChangeText={(text) => setPassword(text)}
            value={password}
          >
          </TextInput>
        </View>
        <View style={styles.olvidarContainer}>
          <TouchableOpacity onPress={handleForgot}>
            <Text style={styles.olvidar}>Olvidaste tu Contraseña?</Text>
          </TouchableOpacity>

        </View>
        <View style={styles.loginButton}>
          <TouchableOpacity onPress={handleSignin}>
            <Text style={styles.loginButtonText}>
              {loading ? "Loading" : "Login"}
            </Text>
          </TouchableOpacity>

        </View>

        <View style={styles.signupGroup}>
          <TouchableOpacity onPress={handleSignup}>
            <Text style={styles.signup}>
              SignUp
            </Text>
          </TouchableOpacity>

        </View>

      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#3b3a3a",
    alignItems: "center",
    paddingHorizontal: 25,
  },
  loginHeader: {
    marginBottom: 25,
  },
  loginContainer: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "skyblue",
    padding: 25, borderRadius: 20,
    borderWidth: 1,
    borderColor: "white",

  },
  emailContainer: {
    marginBottom: 20,
  },
  emailInput: {
    width: '100%',
    minHeight: 50,
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  passwordContainer: {

  },
  passwordInput: {
    marginTop: 10,
    width: '100%',
    minHeight: 50,
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  emailText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'darkblue',
    marginBottom: 10,
  },
  passwordText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'darkblue',
    marginBottom: 10,
  },
  loginButton: {
    marginTop: 20,
    width: "100%",
    height: 50,
    backgroundColor: "blue",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  loginButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  olvidarContainer: {
    marginTop: 20,
    alignItems: "flex-end",
  },
  olvidar: {
    color: "darkblue",
    fontWeight: "bold",
    fontSize: 18,
  },
  signupGroup: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  signup: {
    color: "darkblue",
    fontWeight: "bold",
    fontSize: 18,
  },
  logoutButton: {
    width: "100%",
    maxWidth: 420,
    height: 90,
    backgroundColor: "blue",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  logoutText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 28,
  },
  logoImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: 'blue',
    marginTop: 40,
  }


})