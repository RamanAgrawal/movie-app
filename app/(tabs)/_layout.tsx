import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { Tabs } from "expo-router";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
const tabs = [
  {
    name: "index",
    options: {
      title: "Home",
      headerShown: false,
      tabBarIcon: icons.home,
    },
  },
  {
    name: "search",
    options: {
      title: "Search",
      headerShown: false,
      tabBarIcon: icons.search,
    },
  },
  {
    name: "saved",
    options: {
      title: "Saved",
      headerShown: false,
      tabBarIcon: icons.save,
    },
  },
  {
    name: "profile",
    options: {
      title: "Profile",
      headerShown: false,
      tabBarIcon: icons.person,
    },
  },
];

interface TabIconProps {
  tab: {
    name: string;
    options: {
      title: string;
      headerShown: boolean;
      tabBarIcon: any;
    };
  };
  focused: boolean;
}
const TabIcon: FC<TabIconProps> = ({ tab, focused }) => {
  return (
    <>
      {!focused ? (
        <View className="size-full justify-center items-center rouneded-full  mt-4">
          <Image
            source={tab.options.tabBarIcon}
            className="size-5"
            tintColor="#A8B5DB"
          ></Image>
        </View>
      ) : (
        <ImageBackground
          source={images.highlight}
          className="flex flex-row flex-1 min-w-[112px] min-h-16 mt-4 justify-center items-center rouneded-full overflow-hidden"
        >
          <Image
            source={tab.options.tabBarIcon}
            className="size-5"
            tintColor="#151213"
          ></Image>
          <Text className={` text-secondary font-semibold text-base ml-2  `}>
            {tab.options.title}
          </Text>
        </ImageBackground>
      )}
    </>
  );
};
const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#0f0D23",
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 36,
          height: 52,
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "#0f0D23",
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.options.title,
            headerShown: tab.options.headerShown,
            tabBarIcon: ({ focused }: { focused: boolean }) => (
              <TabIcon tab={tab} focused={focused} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default _layout;

const styles = StyleSheet.create({});
