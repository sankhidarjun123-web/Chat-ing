import { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';



const colors = {
    light: {
        background: "#F1F2F2",
        surface: "#FFFFFF",
        surfaceSecondary: "#E3E5E6",
        primary: "#927044",
        primaryHover: "#785B36",
        accent: "#B08D57",
        textPrimary: "#292D30",
        textSecondary: "#73797D",
        border: "#D1D4D6",
        messageSent: "#D9DADB",
        messageReceived: "#FFFFFF",
        inputBackground: "#E6E8E9",
        activeNavigation: "#927044",
        success: "#648C72",
        error: "#B9655D",
        notification: "#B08D57",
    },

    dark: {
        background: "#17191B",
        surface: "#222629",
        surfaceSecondary: "#303538",
        primary: "#B08D57",
        primaryHover: "#C3A16D",
        accent: "#C2A06B",
        textPrimary: "#E8E9E9",
        textSecondary: "#AEB4B7",
        border: "#41474A",
        messageSent: "#49443A",
        messageReceived: "#303538",
        inputBackground: "#292E31",
        activeNavigation: "#C2A06B",
        success: "#79AC8A",
        error: "#D77E74",
        notification: "#C2A06B",
    },
};



/* Theme context return type */
type Theme = "light" | "dark";
interface ThemeContextProps {
    theme: typeof colors.light;
    mode: Theme;
    toggleTheme: () => void;
    isThemeLoaded: boolean;
}


/*Theme Context*/
const ThemeContext = createContext<ThemeContextProps | null>(null);


/*Theme Provider*/
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {


    const [mode, setMode] = useState<Theme>("light");
    const [isThemeLoaded, setIsThemeLoaded] = useState(false);


    useEffect(() => {

        /*Theme Load at the start*/
        const loadTheme = async () => {

            try {
                const savedTheme = await AsyncStorage.getItem("theme");

                if (savedTheme === "light" || savedTheme === "dark") {
                    setMode(savedTheme);
                }
            } catch (err) {

                if (err instanceof Error) {
                    console.error("Error loading theme from AsyncStorage:", err.message);
                }
            } finally {
                setIsThemeLoaded(true);
            }
        }

        loadTheme();
    }, []);


    /*Theme set function*/
    const setTheme = async (newMode: Theme) => {

        try {
            setMode(newMode);
            await AsyncStorage.setItem("theme", newMode);
        } catch (err) {
            if (err instanceof Error) {
                console.error("Error saving theme to AsyncStorage:", err.message);
            }
        }
    }

    const toggleTheme = () => {
        setTheme(mode === "light" ? "dark" : "light");
    }

    return <ThemeContext.Provider value={{ theme: colors[mode], mode, toggleTheme, isThemeLoaded }}>
        {children}
    </ThemeContext.Provider>
}



/*Custom Hook to use Theme Context*/ 
export const useTheme = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }

    return context;
};

