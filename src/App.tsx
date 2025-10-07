import '../globals.css';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Dropdown } from 'react-native-element-dropdown';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import { RefObject, useRef, useState, useEffect } from 'react';
import VKeyboard from './components/VKeyboard';

function App() {
  const data = [
    { label: 'Doller ', value: '1' },
    { label: 'USD ', value: '2' },
    { label: 'Item 3', value: '3' },
    { label: 'Item 4', value: '4' },
  ];

  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [focussedInput, setFocussedInput] = useState<RefObject<null> | ''>('');

  const fromAmountRef = useRef(null);
  const toAmountRef = useRef(null);

  function input(value: string): void {
    if (focussedInput === fromAmountRef) {
      setFromAmount(prev => prev + value);
    } else if (focussedInput === toAmountRef) {
      setToAmount(prev => prev + value);
    }
  }

  function clear(): void {
    if (focussedInput === fromAmountRef) {
      setFromAmount('');
    } else if (focussedInput === toAmountRef) {
      setToAmount('');
    }
  }

  useEffect(() => {
    setFocussedInput(fromAmountRef);
  }, []);

  return (
    <SafeAreaProvider>
      <View className="bg-slate-950 w-full h-full px-6">
        {/* header */}
        <View>
          <View>
            <Text className="text-2xl text-white font-bold text-center my-10">
              Currency Converter
            </Text>
          </View>
          <View className="bg-slate-600 px-4 py-6 flex-row justify-between rounded-md">
            {/* dropdown1 */}
            <View className="w-[42%] rounded-md flex-row gap-1 items-center">
              <Dropdown
                data={data}
                search={false}
                labelField={'label'}
                placeholder="USD"
                valueField={'value'}
                onChange={item => {
                  console.log(item);
                }}
                style={styles.dropdown}
                placeholderStyle={styles.dropdownText}
                containerStyle={styles.containerStyle}
                selectedTextStyle={styles.dropdownText}
              />
            </View>
            {/* switcher */}
            <View className="bg-white w-8 h-8 rounded-md flex justify-center items-center">
              <FontAwesome6 name="shuffle" iconStyle="solid" size={20} />
            </View>
            {/* dropdown2 */}
            <View className="w-[42%] rounded-md flex-row gap-1 items-center">
              <Dropdown
                data={data}
                search={false}
                labelField={'label'}
                placeholder="USD"
                valueField={'value'}
                onChange={item => {
                  console.log(item);
                }}
                style={styles.dropdown}
                placeholderStyle={styles.dropdownText}
                containerStyle={styles.containerStyle}
                selectedTextStyle={styles.dropdownText}
              />
            </View>
          </View>
        </View>

        {/* inputs */}
        <View className="mt-6">
          {/* Input Text 1 */}

          <View className="mt-4">
            <Text className="text-slate-500 font-xs my-1">USD Amount: </Text>
            <TouchableOpacity
              ref={fromAmountRef}
              className={`border-b-2 ${
                focussedInput === fromAmountRef
                  ? 'border-blue-400'
                  : 'border-white'
              }`}
              onPress={() => setFocussedInput(fromAmountRef)}
            >
              <Text className="text-slate-200 text-3xl/loose font-bold ">
                {fromAmount ? (
                  fromAmount
                ) : (
                  <Text className="text-slate-500">e.g. 100</Text>
                )}
              </Text>
            </TouchableOpacity>
          </View>
          {/* Input Text 2 */}
          <View className="mt-4">
            <Text className="text-slate-500 font-xs my-1">INR Amount: </Text>
            <TouchableOpacity
              ref={toAmountRef}
              className={`border-b-2  ${
                focussedInput === toAmountRef
                  ? 'border-blue-400'
                  : 'border-white'
              }`}
              onPress={() => setFocussedInput(toAmountRef)}
            >
              <Text className="text-slate-200 text-3xl/loose font-bold">
                {toAmount ? (
                  toAmount
                ) : (
                  <Text className="text-slate-500">e.g. 100</Text>
                )}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Virtual keyboard */}
        <VKeyboard input={input} clear={clear} />
      </View>
    </SafeAreaProvider>
  );
}

export default App;

const styles = StyleSheet.create({
  dropdown: {
    width: '100%',
  },
  containerStyle: {
    borderRadius: 8,
    marginTop: 4,
  },
  dropdownText: {
    color: '#ffffff',
    fontSize: 14,
  },
});
