import React from "react";
import { View, Image,Text } from "react-native";


const CircleLogo = () => {
    return(
        <View>
            <Image
                source={"require('../../assets/favicon.png')"}
                style={{
                    width:300,
                    height:200,
                    marginVertical:20,}}
            />
        </View>
    )

}