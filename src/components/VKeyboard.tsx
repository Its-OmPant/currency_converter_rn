import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

interface VKeyboardProps {
  input: (arg: string) => void;
  clear: () => void;
}

const VKeyboard = ({ input, clear }: VKeyboardProps) => {
  return (
    <View className="mt-10">
      <View className="my-3 flex-row items-center justify-between gap-3">
        <TouchableOpacity
          onPress={() => input('7')}
          className="bg-slate-500 h-[60px] flex-1 justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">7</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => input('8')}
          className="bg-slate-500 h-[60px] flex-1  justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">8</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => input('9')}
          className="bg-slate-500 h-[60px] flex-1  justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">9</Text>
        </TouchableOpacity>
      </View>
      <View className="my-3 flex-row items-center justify-between gap-3">
        <TouchableOpacity
          onPress={() => input('4')}
          className="bg-slate-500 h-[60px] flex-1 justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">4</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => input('5')}
          className="bg-slate-500 h-[60px] flex-1  justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">5</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => input('6')}
          className="bg-slate-500 h-[60px] flex-1  justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">6</Text>
        </TouchableOpacity>
      </View>
      <View className="my-3 flex-row items-center justify-between gap-3">
        <TouchableOpacity
          onPress={() => input('1')}
          className="bg-slate-500 h-[60px] flex-1 justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">1</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => input('2')}
          className="bg-slate-500 h-[60px] flex-1  justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">2</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => input('3')}
          className="bg-slate-500 h-[60px] flex-1  justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">3</Text>
        </TouchableOpacity>
      </View>
      <View className="my-3 flex-row items-center justify-between gap-3">
        <TouchableOpacity
          onPress={() => input('0')}
          className="bg-slate-500 h-[60px] flex-1 justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">0</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => input('.')}
          className="bg-slate-500 h-[60px]  flex-1 justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">.</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={clear}
          className="bg-blue-500 h-[60px] flex-1  justify-center items-center rounded-full"
        >
          <Text className="text-white text-xl font-bold ">C</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VKeyboard;
