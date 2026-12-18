import { Pressable, Text, ViewStyle, TextStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import type { LucideIcon } from "lucide-react-native";


export interface ButtonType { 
    title?: string; 
    onPress?: () => void;
    componentStyle?: ViewStyle;
    textStyle?: TextStyle;
    icon?: null | LucideIcon;
    className?: string;
    touchEffect?: boolean;
};


const Button = ({ 
    title = "",
    icon = null, 
    onPress = () => {},
    componentStyle = {} as ViewStyle,
    textStyle = {} as TextStyle,
    className,
    touchEffect = false
}: ButtonType) => {

    const { theme } = useTheme();

    const Icon = icon;
    return (
        <Pressable
            onPress={() => onPress()}
            style={{ 
                ...componentStyle,
                backgroundColor: componentStyle.backgroundColor || `${theme.accent}`,
                width: componentStyle.width || "100%",
                display: componentStyle.display || "flex",
                alignItems: componentStyle.alignItems || "center",
                justifyContent: componentStyle.justifyContent || "center",
                flexDirection: componentStyle.flexDirection || "row"
            }}
            className={`p-3 bg-primary rounded-full shadow-xl ${touchEffect && `active:bg-[var(--surface-secondary)] p-1 rounded-full`} ${className}`}>

            {Icon && <Icon color={textStyle.color || theme.textPrimary} />}
            <Text 
            style={{ 
                ...textStyle,
                color: textStyle.color || theme.textPrimary 
            }}
            className="text-center font-bold">
                {title}
            </Text>
        </Pressable>
    )
}

export default Button;