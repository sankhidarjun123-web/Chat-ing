import { View } from "react-native";
import Button from "./Button";
import { useTheme } from "@/theme/ThemeProvider";
import { Moon, Sun } from "lucide-react-native";
import Selector from "./Selector";


const CommonTop = () => {

    const { theme, mode, toggleTheme } = useTheme();

    return <View className='w-full pt-5 pr-5 flex flex-row items-center justify-end'
        style={{
            backgroundColor: theme.background
        }}
    >

        {/*Language selector*/}
        <Selector title="Language" />
        
        {/*The button to change toggle the theme*/}
        <Button
            icon={mode === "light" ? Moon : Sun}
            onPress={toggleTheme}
            componentStyle={{
                display: "flex",
                width: 56,
                height: 48,
                borderRadius: 24,
                padding: 0,
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "row"
            }}
        />

    </View>
}


export default CommonTop;