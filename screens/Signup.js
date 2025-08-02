import React from "react";
import { View,Text, Button,TouchableOpacity,Image } from "react-native";
import Userinput from "../components/auth/Userinput";
import { useState } from "react";
import SubmitButton from "../components/submitButton";
import axios from "axios";
import CircleLogo from "../components/auth/CircleLogo";

const Signup = () => {
    const [name, setName] = useState("kaustav");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");   
    const [loading, setLoading] = useState(false);

    const handleSubmit = async() => {
      setLoading(true);
      if (!name || !email || !password) {
        console.warn("Please fill all fields");
        alert("Please fill all fields");
        setLoading(false);
        return;
      }
      console.log("Submitting signup form with:", { name, email, password });
      try {
        const {data} = await axios.post("http://localhost:8081/api/signup", {name, email, password});
        setLoading(false);
        console.log("Signup successful:", data);
        alert("Signup successful");
        
      } catch (error) {
        console.error("Error during signup:", error);
        setLoading(false);
        
      }
    }
  return (
    <View  style={{ flex:1,justifyContent:"center"}}>
      

        <Text style={{fontSize:20,marginBottom:10}}>SignUp</Text>
         
      
     <View>
        <Userinput name="Name" value={name} setValue={setName} autoCapitalize="words" autoCorrect={false}/>
        <Userinput name="Email"  value={email} setValue={setEmail} autoCompleteType="email" keyBoardType="email-address" />
        <Userinput name="Password" value={password} setValue={setPassword} secureTextInput={true} autoCompleteType="password" />
        </View>
       
        <Text>{JSON.stringify({name,email,password},null,4)}</Text>
         <SubmitButton title="SignUp" handleSubmit={handleSubmit}/>
   
    </View>
   
  );
}

export default Signup;