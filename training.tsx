/*function reverseString(word: string): string {
  return word.split('').reverse().join('');
}
console.log(reverseString("hello"));
//----------------------------------------
function getEvenNumbers(numbers:number[]): number[]{
    return numbers.filter(num=>num%2===0)

}
//---------------------------------------
const user = {
  name: "Ali",
  age: 17,
  isActive: true
};

function canLogin(user: {
  name: string;
  age: number;
  isActive: boolean;
}): boolean {
  return user.age >= 18 && user.isActive === true;
}

//---------------------------------------
interface Product {
  id: number;
  name: string;
  price: number;
}

function applyDiscount(product: Product, discount: number): Product {
  const discountedPrice = product.price - (product.price * discount / 100);

  return {
    ...product,
    price: discountedPrice
  };
}
//------------------------------------------
function groupBy(numbers: number[]) {
  return {
    even: numbers.filter(num => num % 2 === 0),
    odd: numbers.filter(num => num % 2 !== 0),
  };
}
//------------------------------------------

const lastname="shoka";
const age = 20;

console.log(`My name is ${lastname} and I am ${age} years old`);
//--------------------------------------------
function add(a: number, b: number): number {
  return a + b;
}
//--------------------------------------------
function maxArray(numbers: number[]):number{
    return Math.max(...numbers)
    
    }

//--------------------------------------------
function sum(numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}
//--------------------------------------------
async function wait() {
  await new Promise(resolve => setTimeout(resolve, 2000));

  console.log("Done");
}
//----------------------------------------------
const user = {
  role: "",
  age: 20
};

const { role, age } = user;//Destructuring
//------------------------------------------------
const updatedUser = {
  ...user,//نسخة جديدة
  age: 30//تعديل العمر
};
//------------------------------------------------
async function getUsers(): Promise<void> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const data = await response.json();

  console.log(data);
}

getUsers();
//-----------------------------------------------
try {
  throw new Error("Something went wrong");
} catch (error) {
  console.log(error);}
  //---------------------------------------------
 */
 type Task = {
  id: number;
  title: string;
};

let tasks: Task[] = [];

function addTask(title: string): void {
  const newTask: Task = {
    id: Date.now(),
    title,
  };

  tasks.push(newTask);
}

function deleteTask(id: number): void {
  tasks = tasks.filter((task) => task.id !== id);
}

function showTasks(): void {
  console.log(tasks);
}

addTask("Learn TypeScript");
addTask("Build Project");
deleteTask(1);

showTasks();
//------------------------------------
/*import { View, Text, FlatList, Image } from "react-native";

export default function ProductsScreen() {

  const products = [
    {
      id: "1",
      name: "iPhone 15",
      price: "$999",
      image:
        "https://via.placeholder.com/100",
    },
    {
      id: "2",
      name: "Samsung S24",
      price: "$850",
      image:
        "https://via.placeholder.com/100",
    },
    {
      id: "3",
      name: "MacBook Pro",
      price: "$2200",
      image:
        "https://via.placeholder.com/100",
    },
  ];

  return (
    <View style={{ flex: 1, padding: 20 }}>

      <FlatList
        data={products}//البيانات التي ستعرض

        keyExtractor={(item) => item.id}//مفتاح فريد لكل عنصر

        renderItem={({ item }) => (//كيف سينفذ التطبيق 
          <View
            style={{
              backgroundColor: "#fff",
              padding: 15,
              marginBottom: 15,
              borderRadius: 10,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{
                width: 80,
                height: 80,
                borderRadius: 10,
                marginRight: 15,
              }}
            />

            <View>
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                {item.name}
              </Text>

              <Text style={{ color: "green", marginTop: 5 }}>
                {item.price}
              </Text>
            </View>
          </View>
        )}
      />

    </View>
  );
}*/
/*import { Picker } from "@react-native-picker/picker";
import { useState } from "react";

export default function App() {
  const [language, setLanguage] = useState("js");

  return (
    <Picker
      selectedValue={language}
      onValueChange={(value) => setLanguage(value)}
    >
      <Picker.Item label="JavaScript" value="js" />
      <Picker.Item label="TypeScript" value="ts" />
    </Picker>
  );
}*/
/*import { Switch, View } from "react-native";
import { useState } from "react";

export default function App() {
  const [isEnabled, setIsEnabled] = useState(false);

  return (
    <View>
      <Switch
        value={isEnabled}
        onValueChange={setIsEnabled}
      />
    </View>
  );
}*/
/*interface User {
  name: string;
  age: number;
}

const user: User = {
  name: "Ali",
  age: 20,
};*/
/*import { lazy, Suspense } from "react";

const Home = lazy(() => import("./Home"));

export default function App() {
  return (
    <Suspense fallback={<Text>Loading...</Text>}>
      <Home />
    </Suspense>
  );
}*/
