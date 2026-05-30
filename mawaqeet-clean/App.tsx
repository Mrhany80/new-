import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, I18nManager,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';

// Force RTL
if (!I18nManager.isRTL) {
  I18nManager.allowRTL(true);
  I18nManager.forceRTL(true);
}

// ── Simple screens (no hooks, no animations) ─────────────

function HomeScreen() {
  return (
    <View style={s.center}>
      <Text style={s.title}>مواقيت | أذكار السنة</Text>
      <Text style={s.sub}>جاري تحميل أوقات الصلاة...</Text>
    </View>
  );
}

function AdhkarScreen() {
  return (
    <View style={s.center}>
      <Text style={s.title}>الأذكار والأدعية</Text>
    </View>
  );
}

function QiblaScreen() {
  return (
    <View style={s.center}>
      <Text style={s.title}>اتجاه القبلة</Text>
    </View>
  );
}

function TasbihScreen() {
  return (
    <View style={s.center}>
      <Text style={s.title}>المسبحة</Text>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={s.center}>
      <Text style={s.title}>الإعدادات</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="auto" />
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarStyle: { backgroundColor: '#fff', height: 60 },
            }}>
            <Tab.Screen name="الرئيسية"  component={HomeScreen}     options={{ tabBarLabel: 'الرئيسية'  }} />
            <Tab.Screen name="الأذكار"   component={AdhkarScreen}   options={{ tabBarLabel: 'الأذكار'   }} />
            <Tab.Screen name="القبلة"    component={QiblaScreen}    options={{ tabBarLabel: 'القبلة'    }} />
            <Tab.Screen name="المسبحة"   component={TasbihScreen}   options={{ tabBarLabel: 'المسبحة'   }} />
            <Tab.Screen name="الإعدادات" component={SettingsScreen} options={{ tabBarLabel: 'الإعدادات' }} />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const s = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F5EF',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A5C38',
    textAlign: 'center',
    marginBottom: 12,
  },
  sub: {
    fontSize: 16,
    color: '#6B6B6B',
    textAlign: 'center',
  },
});
