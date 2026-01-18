import { router, Stack, useSegments } from "expo-router";
import { CalendarCheck, ChevronLeft } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const TodoLayout = () => {
  const segments = useSegments() as string[];
  const isEditPage = segments.includes("edit");
  const headerTitle = isEditPage ? `Edit Task` : "Add Task";
  return (
    <View className="flex-1">
      <View className="bg-primary pt-12 pb-5 px-6 shadow-lg">
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row gap-2 items-center">
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeft color="#fff" height={28} width={24} />
            </TouchableOpacity>

            <Text className="text-2xl font-bold text-white ml-3">
              {headerTitle}
            </Text>
          </View>
          <CalendarCheck color="#fff" size={28} />
        </View>
      </View>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="new" options={{ headerShown: false }} />
        <Stack.Screen name="[id]/edit" options={{ headerShown: false }} />
      </Stack>
    </View>
  );
};

export default TodoLayout;
