import react from "react";
import { View, Text, TouchableOpacity } from "react-native";
const SubmitButton = ({title,handleSubmit,loading }) => {
    return (
         <TouchableOpacity 
         onPress={handleSubmit}
          style={{
            backgroundColor:"#ac02b5ae",
            height:30,
            bottom:100,
            justifyContent:"center",
            borderRadius:24,
          }}
        >
          <Text style={{fontFamily:"bold", alignItems:"center", textAlign:"center"}}>
           {loading ? "Loading..." : title}


          </Text>
        </TouchableOpacity>
    )
}
export default SubmitButton;