import { router } from 'expo-router';
import React, { useRef } from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import Swiper from "react-native-swiper";

const welcome = () => {
    const swiperRef = useRef<Swiper>(null);

    return (
        <SafeAreaView className='flex-1 bg-purple'>
            <TouchableOpacity 
                onPress={() => {
                    router.replace("/(auth)/sign-up");
                }}
                className='w-full flex justify-end items-end p-5'
            >
                <Text className='text-black font-JakartaBold text-md'>Skip</Text>
            </TouchableOpacity>
            
            <View className='flex-1'>
                <Swiper 
                    ref={swiperRef}
                    loop={false}
                    dot={<View className='w-2 h-2 bg-gray-300 rounded-full mx-1' />}
                    activeDot={<View className='w-2 h-2 bg-white rounded-full mx-1' />}
                    showsButtons={false}
                    style={{ flex: 1 }}
                >
                    {/* Add your slides here */}
                    <View className='flex-1 items-center justify-center p-5'>
                        <Text className='text-white font-JakartaBold text-2xl text-center mb-4'>
                            Welcome to Our App
                        </Text>
                        <Text className='text-white font-Jakarta text-base text-center'>
                            Discover amazing features and get started with your journey.
                        </Text>
                    </View>
                    
                    <View className='flex-1 items-center justify-center p-5'>
                        <Text className='text-white font-JakartaBold text-2xl text-center mb-4'>
                            Easy to Use
                        </Text>
                        <Text className='text-white font-Jakarta text-base text-center'>
                            Our intuitive interface makes everything simple and accessible.
                        </Text>
                    </View>
                    
                    <View className='flex-1 items-center justify-center p-5'>
                        <Text className='text-white font-JakartaBold text-2xl text-center mb-4'>
                            Get Started
                        </Text>
                        <Text className='text-white font-Jakarta text-base text-center mb-6'>
                            Ready to begin? Let's create your account and dive in!
                        </Text>
                        <TouchableOpacity 
                            onPress={() => router.replace("/(auth)/sign-up")}
                            className='bg-white px-6 py-3 rounded-lg'
                        >
                            <Text className='text-purple font-JakartaBold text-base'>
                                Get Started
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Swiper>
            </View>
        </SafeAreaView>
    );
};

export default welcome;