import { View, Image, ImageSourcePropType } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeProvider";

type TabOptionsProps = {
    focused: boolean;
    size: number;
    iconName?: React.ComponentProps<typeof Ionicons>["name"] | null;
    imageSource?: ImageSourcePropType | null;
};

const TabOptions = ({
    focused,
    size,
    iconName = null,
    imageSource = null,
}: TabOptionsProps) => {

    const { theme } = useTheme();

    return (
        <View className={`rounded-full flex items-center justify-center ${focused && "bg-[var(--surface-secondary)]"}`}>
            {iconName ? (
                <Ionicons
                    name={iconName}
                    size={size}
                    color={
                        focused
                            ? theme.accent
                            : theme.textSecondary
                    }
                />
            ) : imageSource ? (
                <Image
                    source={imageSource}
                    accessibilityLabel="Tab image"
                    style={{
                        width: size,
                        height: size,
                        borderRadius: size / 2,
                    }}
                    resizeMode="cover"
                />
            ) : null}
        </View>
    );
};

export default TabOptions;
