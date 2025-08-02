import React from "react";
import { View,TextInput,Text } from "react-native";


const Userinput = ({name,value,setValue,
    autoCapitalize="none",
    secureTextInput,
    keyBoardType="default",
    autoCorrect=false,
    }) => {
  return (
    <View  style={{ marginHorizontal:24}}>
    
      <View>
        <Text style={{fontWeight:10}}>{name}</Text>
        <TextInput
                    autoCorrect={autoCorrect}
                    keyboardType={keyBoardType}
                    autoCapitalize={autoCapitalize}
                    secureTextEntry={secureTextInput}
                    
            style={{ height: 35, 
                     width: 200,
                     color:'blue',
                     borderBottomWidth: 1,
                     borderBottomColor: 'black',
                     marginBottom: 30
                   }}
                   value={value}
                   onChangeText={(text) => setValue(text)}
        />
      </View>
    </View>
  );
}

export default Userinput;