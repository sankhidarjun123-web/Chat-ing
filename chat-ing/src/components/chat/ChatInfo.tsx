import { View, Text, Image, Pressable } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { useRouter } from 'expo-router';


const ChatInfo = ({ chat }: { chat: any }) => {

    const { theme } = useTheme();
    const router = useRouter();


    return (
        <Pressable 
        onPress={() => router.push({ pathname: "/chat/[id]",
            params: { id: chat.id }
        })}
        className="flex-row items-center py-3 px-4 bg-[var(--surface)] active:bg-[var(--surface-secondary)]" 
        >
            <Image
                source={{ uri: chat.image }}
                className="h-14 w-14 rounded-full"
            />
            <View className="ml-3 flex-1 border-b pb-3" style={{ borderColor: theme.border }}>
                <View className="mb-1 flex-row items-center justify-between">
                    <Text className="text-base font-semibold" style={{ color: theme.textPrimary }}>
                        {chat.name}
                    </Text>
                    <Text className="ml-2 text-xs" style={{ color: theme.textSecondary }}>
                        {chat.time}
                    </Text>
                </View>
                <Text numberOfLines={1} className="text-sm" style={{ color: theme.textSecondary }}>
                    {chat.message}
                </Text>
            </View>
        </Pressable>
    )
}


export default ChatInfo;