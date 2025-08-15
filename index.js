//注释
console.log('hello world')
//变量：ver，let,const

//原生数据类型：string，number，bollean，null(压根没有），undefined（空）

const username = "bro";
const age = "30";
const rate = 4.5;
const x = null;
const y = undefined
let z

console.log(typeof username);//(字符类型)
console.log(typeof age);//同上
console.log(typeof rate);//数字类型
console.log(typeof x);
console.log(typeof y);
console.log(typeof z);

//连接字符与数字,反引号包裹${}

console.log(`My name is ${username},I'm ${age}`);


const hello = (`My name is ${username},I'm ${age}`);//定义并且使用

console.log (hello)

//属性

const s = "hello uiuiuiu";

console.log(s.substring(0,5));//只显示s的0～5的字符串
console.log(s.substring(0,5).toUpperCase());//toUpperCase,此参数使其大写
console.log(s.split(''))//分割字符

const a = "apple,banana,pear,orange";
console.log(a.split(","));

//数组

const numbers = new Array(1,2,3,4,5);
const fruits = ["apple","pear"];

fruits.push("elephant");//尾部追加数组
fruits.unshift("pig");//头部追加数组
fruits.pop();//删除末尾

console.log(Array.isArray("hello"));//判断是否为数组
console.log(Array.isArray(numbers));//判断是否为数组

console.log(numbers.indexOf(1));//已知组内元素求序号，否则输出-1

console.log(numbers);
console.log(fruits[2]);//从0开始索引元素


//对象
//以下换行用逗号，先前都是分号
const person = {
    firstname: "happmeller",
    lastname: "zack",
    age: 15,
    hobbies: ["play tieshankao","do love","make girlfirend"],
    address: {
        street: "XuanCheng,JinXian",
        city: "huijin",
    },
};

console.log (person.address);//通过名+数据类型的方式可以访问对应的数据
console.log (person.hobbies[1-1]);//通过名+数据类型的方式可以访问对应的数据
console.log (person.address.city);//通过名+数据类型的方式可以访问对应的数据


const {
    firstname,
    lastname,
    address: {city},

} = person;//抽取数据并把它变成一个新的变量

console.log(firstname);
console.log(city);
console.log(lastname);

person.emall = "163.com";//追加属性

const {
    emall,
} = person;

console.log(emall);

//对象数组

const todos = [
    {
        id: 1,
        text: "吃饭",
        isCompleted: true,
    },
    {
        id: 2,
        text: "吃💩",
        isCompleted: true,
    },
    {
        id: 3,
        text: "截图发朋友圈",
        isCompleted: false,
    },
];


const todosJSON = JSON.stringify(todos)
console.log(todosJSON);



console.log(todos[0].text);


//条件语句

const mathnumber1 = 3;
const mathnumber2 = 8;
//===会考虑数据类型
if(mathnumber1 > 5 || mathnumber2 > 9) {
    console.log('yes')
}else if (mathnumber1 > 9.9) {
    console.log('no')
}else {
    console.log('no')
};


if(mathnumber1 > 3 && mathnumber2 > 3) {
    console.log('yes')
}else {
    console.log('no')
}

//用｜｜表示或，&&表示并且


//三目运算
const mathnumber3 =11;
const color = mathnumber3 > 10 && mathnumber1 >2 ? "red" : "blue"//条件为真时为红色，否则为蓝色

console.log(color);


//switch语句

switch(color){
    case"red":
    console.log ("红的");
    break;
    case"blue":
    console.log ("蓝的");
    break;
    default:
        console.log ("未匹配成功用default");

};//break可以隔离

//循环
//先让i为1，然后判断如果小于10，则给自己加一
for (let i = 0; i <= 10; i++){
    console.log(i)

};

//while
let i = 0;
while (i < 10){
    console.log(`输出0~9:${i}`);
    i++;
};



