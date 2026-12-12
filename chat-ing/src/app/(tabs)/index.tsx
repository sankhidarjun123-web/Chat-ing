import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../theme/ThemeProvider";



/*Dummy data need to be removed from the chat later on*/
const names = [
    "Aarav Sharma", "Maya Patel", "Ishaan Gupta", "Ananya Singh", "Rohan Mehta",
    "Priya Nair", "Kabir Khan", "Diya Verma", "Arjun Reddy", "Sara Thomas",
    "Vivaan Shah", "Aisha Kapoor", "Reyansh Joshi", "Zara Ali", "Aditya Rao",
    "Meera Iyer", "Dev Malhotra", "Nisha Das", "Krish Bansal", "Tara Menon",
    "Neil Fernandes", "Riya Chawla", "Atharv Kulkarni", "Sana Sheikh", "Dhruv Sethi",
    "Ira Mukherjee", "Yash Thakur", "Kiara Bose", "Samir Banerjee", "Myra Pillai",
    "Omkar Patil", "Leah D'Souza", "Harsh Vardhan", "Pooja Mishra", "Manav Jain",
    "Alia Roy", "Siddharth Kapoor", "Navya Krishnan", "Rahul Ghosh", "Simran Kaur",
    "Ayaan Qureshi", "Kavya Desai", "Parth Trivedi", "Elina George", "Shivam Yadav",
    "Anika Sen", "Vedant Pawar", "Noor Fatima", "Karan Oberoi", "Sia Chatterjee",
];

const messages = [
    "Hey, how's it going?", "I'll be there in 10 minutes.", "That sounds great!", "Did you see my message?",
    "Thanks for sharing 😊", "Let's catch up this weekend.", "On my way now!", "Haha, that's hilarious 😂",
    "Can you send me the details?", "Good morning!", "Just finished the meeting.", "See you soon!",
    "I've sent the photos 📸", "What time works for you?", "Absolutely, count me in.", "Have a great day!",
    "Let me check and get back to you.", "That place looks amazing.", "Call me when you're free.", "No worries at all!",
    "The file is in the group.", "Sounds like a plan 👍", "Happy birthday! 🎉", "Did you reach home?",
    "I'll take care of it.", "Lunch tomorrow?", "This made my day 😄", "Thanks a lot!",
    "We should do this again.", "I'm running a little late.", "Perfect, see you then.", "Could you help me with this?",
    "Great work on the project!", "Just got your email.", "Let's talk later.", "Have you tried that new cafe?",
    "I really appreciate it.", "Everything is sorted now.", "Sending it right away.", "Good night 🌙",
    "That was so much fun!", "Are we still meeting today?", "I'll share the link soon.", "Take care!",
    "Yes, that works for me.", "The tickets are booked 🎟️", "I'll be there shortly.", "What do you think?",
    "Thanks for letting me know.", "Talk to you tomorrow!",
];

const times = [
    "9:41 AM", "9:28 AM", "Yesterday", "Yesterday", "Tue", "Tue", "Mon", "Mon", "Sun", "Sun",
    "Sat", "Sat", "Fri", "Fri", "Thu", "Thu", "Wed", "Wed", "12/10/26", "12/10/26",
    "12/09/26", "12/09/26", "12/08/26", "12/08/26", "12/07/26", "12/07/26", "12/06/26", "12/06/26",
    "12/05/26", "12/05/26", "12/04/26", "12/04/26", "12/03/26", "12/03/26", "12/02/26", "12/02/26",
    "12/01/26", "12/01/26", "11/30/26", "11/30/26", "11/29/26", "11/29/26", "11/28/26", "11/28/26",
    "11/27/26", "11/27/26", "11/26/26", "11/26/26", "11/25/26", "11/25/26",
];

const chats = names.map((name, index) => ({
    id: String(index + 1),
    name,
    message: messages[index],
    time: times[index],
    image: `https://i.pravatar.cc/120?img=${index + 1}`,
}));

export default function Chats() {
    const { theme } = useTheme();

    return (
        <SafeAreaView edges={["top", "left", "right"]} 
        className="flex-1" style={{ backgroundColor: theme.background }}>

            {/*All chats of the current user*/}
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}>
                {chats.map((item) => (<View key={item.id} className="flex-row items-center py-3 px-4">
                    <Image
                        source={{ uri: item.image }}
                        className="h-14 w-14 rounded-full"
                    />
                    <View className="ml-3 flex-1 border-b pb-3" style={{ borderColor: theme.border }}>
                        <View className="mb-1 flex-row items-center justify-between">
                            <Text className="text-base font-semibold" style={{ color: theme.textPrimary }}>
                                {item.name}
                            </Text>
                            <Text className="ml-2 text-xs" style={{ color: theme.textSecondary }}>
                                {item.time}
                            </Text>
                        </View>
                        <Text numberOfLines={1} className="text-sm" style={{ color: theme.textSecondary }}>
                            {item.message}
                        </Text>
                    </View>
                </View>))}
            </ScrollView>
            
        </SafeAreaView>
    );
}
