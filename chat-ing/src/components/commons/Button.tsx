import { Pressable, Text, ViewStyle, TextStyle } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import type { LucideIcon } from "lucide-react-native";

const Button = ({ 
    title = "",
    icon = null, 
    onPress = () => {},
    componentStyle = {} as ViewStyle,
    textStyle = {} as TextStyle
}: { title?: string; 
    onPress?: () => void;
    componentStyle?: ViewStyle;
    textStyle?: TextStyle;
    icon?: null | LucideIcon;
}) => {

    const { theme } = useTheme();

    const Icon = icon;
    return (
        <Pressable
            onPress={() => onPress()}
            style={{ 
                ...componentStyle,
                backgroundColor: componentStyle.backgroundColor || `${theme.accent}`,
                borderWidth: 3,
                borderColor: `${theme.border}`,
                width: componentStyle.width || "100%",
                display: componentStyle.display || "flex",
                alignItems: componentStyle.alignItems || "center",
                justifyContent: componentStyle.justifyContent || "center"
            }}
            className="p-5 bg-primary rounded-md">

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