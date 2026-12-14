import { Image } from "react-native";
import { chatName } from "@/data/images";

const AppName = () => {
    return <Image
        source={chatName}
        style={{
            width: 140,
            height: 60,
            resizeMode: "contain"
        }}
    />
}


export default AppName;