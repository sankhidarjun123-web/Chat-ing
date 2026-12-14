import { Platform, View, Text, Image } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { chatHome } from '@/data/images';
import Button from '@/components/commons/Button';
import { router } from 'expo-router';
import { useTranslation } from "react-i18next";
import CommonTop from '@/components/commons/CommonTop';
import { useTheme } from '@/theme/ThemeProvider';
import AppName from '@/components/commons/AppName';




export default function HomeScreen() {

  const { t } = useTranslation();
  const { theme } = useTheme();
  return (
    <SafeAreaView className="flex-1">

      {/*Theme setting top component*/}
      <CommonTop />

      {/*Main component*/}
      <View className={`flex-1 w-full relative  ${Platform.OS === "web" ? "grid md:grid-cols-2" : "flex-col flex"}`}>

        {/*Heading Mobile*/}
        <View
          style={{
            backgroundColor: theme.background
          }}
          className={`z-50 absolute top-0 w-full p-12 pt-5 flex items-center ${Platform.OS === "web" && "hidden"} gap-2 rounded-b-full`}
        >
          <View className='flex flex-row items-center'>
            <Text
              style={{ color: theme.textPrimary }}
              className="text-4xl font-bold p-2"
            >
              {t("landing.title")}
            </Text>

            <AppName />
          </View>

          <Text
            style={{ color: theme.textSecondary }}
            className="text-lg text-center"
          >
            {t("landing.description")}
          </Text>
        </View>


        {/*App Image*/}
        <View className="w-full flex-1 rounded-b-2xl">
          <Image source={chatHome} className={`w-full h-full ${Platform.OS === "android" && "rounded-b-2xl"}`}
            resizeMode="cover"
          />
        </View>

        {/*Get Started Component*/}
        <View style={{ backgroundColor: theme.background }} className={`${Platform.OS === "web" ? "w-full h-full justify-center" : "w-full"} p-5 flex flex-col items-center gap-5`}>

          {/*Heading Web*/}
          <View
            style={{
              backgroundColor: theme.background
            }}
            className={`w-full flex items-center ${Platform.OS === "android" && "hidden"} gap-2 rounded-b-full`}
          >
            <Text
              style={{ color: theme.textPrimary }}
              className="text-4xl font-bold"
            >
              {t("landing.title")} <Text style={{ color: theme.accent }} className="text-4xl font-bold" >{t("landing.app_name")}</Text>
            </Text>

            <Text
              style={{ color: theme.textSecondary }}
              className="text-lg text-center"
            >
              {t("landing.description")}
            </Text>
          </View>

          {/*Get Started*/}
          <Button
            title={t("landing.get_started")}
            onPress={() => router.replace("/authenticate")}
          />
        </View>
      </View>
    </SafeAreaView>);
}