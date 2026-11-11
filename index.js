//模块导入通常放在文件顶部，先声明依赖，再阅读后面的业务代码
import {
    average,
    createCounter,
    calculateGrade,
    groupBy,
    parseJson,
    sortCoursesByScore,
} from "./core.js";

//注释
console.log('hello world')
//变量：ver，let,const

//原始数据类型：string，number，boolean，null，undefined，symbol，bigint
//null表示“开发者主动放了一个空值”，undefined表示“还没有赋值或者不存在”
//typeof null会返回object，这是JS早期留下的历史问题，不代表null真的是对象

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

console.log(s.substring(0,5));//结束位置不包含，所以取到索引0～4，共5个字符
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
//对象里的属性用逗号分隔；普通语句结束用分号，分号也可以省略
//换行不是决定逗号或分号的原因，关键是当前写的是对象还是语句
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
//===会比较数据类型；这里先把逻辑运算符练熟，后面会专门补比较运算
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
//先让i为0，然后判断如果小于等于10，则给自己加一，因此会输出0～10
for (let i = 0; i <= 10; i++){
    console.log(i)

};

//while
let i = 0;
while (i < 10){
    console.log(`输出0~9:${i}`);
    i++;
};

//从这一行开始继续补全“大学Web开发方向本科课程”会要求掌握的核心JS知识
//建议按顺序阅读，每一块都先看注释，再改参数运行一次，最后做每块末尾的小练习


//一、原始类型、类型转换、比较运算

console.log("========== 类型与运算 ==========");

const textNumber = "30";
const realNumber = 30;

console.log(Number(textNumber));//显式转换成数字
console.log(String(realNumber));//显式转换成字符串
console.log(Number("abc"));//无法转换时得到NaN
console.log(Number.isNaN(Number("abc")));//判断NaN要用Number.isNaN

//==会发生隐式类型转换，===要求类型和值都相同
//实际项目优先使用===，只有在明确知道两边类型时才考虑==
console.log("5" == 5);//true
console.log("5" === 5);//false

//下面这些值转成boolean后都是false
const falseValues = [false, 0, -0, 0n, "", null, undefined, NaN];
console.log(falseValues.map((value) => Boolean(value)));

//??只在左边是null或undefined时使用右边，不会把0和空字符串当成空值
const scoreFromForm = 0;
console.log(scoreFromForm || 60);//0被当成false，会错误地得到60
console.log(scoreFromForm ?? 60);//0是有效值，所以仍然是0


//二、函数、参数、返回值

console.log("========== 函数 ==========");

//function声明适合普通业务函数，函数名能直接说明它做什么
function createWelcome(name, course = "JavaScript") {
    return `欢迎${name}学习${course}`;
}

console.log(createWelcome("zack"));

//箭头函数适合短小的转换和回调
const double = (number) => number * 2;
console.log(double(8));

//rest参数把不确定数量的实参收进一个真正的数组
function sum(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log(sum(1, 2, 3, 4, 5));
console.log(average([88, 92, 76, 95]));//可复用函数放在core.js，方便测试

//高阶函数：参数或者返回值是函数
//这类函数能把“固定逻辑”和“变化的逻辑”分开
function createGreeter(prefix) {
    return function greet(name) {
        return `${prefix}，${name}`;
    };
}

const sayGoodMorning = createGreeter("早上好");
console.log(sayGoodMorning("小周"));

//递归：函数自己调用自己，必须有终止条件
function factorial(number) {
    if (!Number.isInteger(number) || number < 0) {
        throw new RangeError("阶乘只接受非负整数");
    }
    if (number === 0) {
        return 1;
    }
    return number * factorial(number - 1);
}

console.log(factorial(5));


//三、作用域、闭包、变量生命周期

console.log("========== 作用域与闭包 ==========");

if (true) {
    const blockValue = "只能在这个代码块里使用";
    var functionValue = "var会泄露到函数作用域";
    console.log(blockValue);
}

console.log(functionValue);
console.log(typeof blockValue);//外面访问不到，所以是undefined

//闭包会保存外层函数里的变量，即使外层函数已经执行结束
//计数器把count藏在函数内部，外部不能直接修改，这叫数据封装
const counter = createCounter(10, 2);
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.getValue());

//小练习：写一个createAccumulator，每次调用都累加参数并返回当前总和


//四、数组：遍历、筛选、转换、聚合

console.log("========== 数组方法 ==========");

const students = [
    { name: "小林", score: 86, tags: ["java", "sql"] },
    { name: "小周", score: 58, tags: ["html", "css"] },
    { name: "小陈", score: 94, tags: ["js", "react"] },
    { name: "小吴", score: 72, tags: ["js", "node"] },
];

//map：把每个元素转换成另一个形状，新数组长度不变
const studentNames = students.map((student) => student.name);
console.log(studentNames);

//filter：留下满足条件的元素
const passedStudents = students.filter((student) => student.score >= 60);
console.log(passedStudents.map((student) => student.name));

//reduce：把很多值聚合成一个值，比如总分、分类、计数
const totalScore = students.reduce((total, student) => total + student.score, 0);
console.log(totalScore);

//find返回第一个匹配元素，some判断“有没有”，every判断“是不是都满足”
console.log(students.find((student) => student.name === "小吴"));
console.log(students.some((student) => student.score < 60));
console.log(students.every((student) => student.score >= 50));

//sort会直接修改原数组，练习时先复制一份，避免意外修改数据
const scoreRanking = [...students].sort((left, right) => right.score - left.score);
console.log(scoreRanking.map((student) => `${student.name}:${student.score}`));

//slice是复制一段，splice是直接在原数组上删除或插入
const firstTwoStudents = students.slice(0, 2);
console.log(firstTwoStudents.map((student) => student.name));

//数组解构和剩余元素
const [firstStudent, ...otherStudents] = students;
console.log(firstStudent.name, otherStudents.length);

//链式调用要先考虑每一步返回什么
const topTags = students
    .flatMap((student) => student.tags)
    .reduce((tagCount, tag) => {
        tagCount[tag] = (tagCount[tag] ?? 0) + 1;
        return tagCount;
    }, {});

console.log(topTags);
console.log(groupBy(students, (student) => (student.score >= 60 ? "及格" : "待补考")));


//五、对象、解构、可选链、类

console.log("========== 对象与面向对象 ==========");

const jsCourse = {
    title: "JavaScript程序设计",
    score: 92,
    teacher: {
        name: "李老师",
        office: null,
    },
    tags: ["web", "frontend"],
};

//解构时可以重命名、设置默认值，也可以直接取嵌套属性
const {
    title: courseTitle,
    teacher: { name: teacherName, office = "暂未填写" },
} = jsCourse;

console.log(courseTitle, teacherName, office);

//?.在对象是null或undefined时停止访问，避免直接报错
console.log(jsCourse.teacher?.office);
console.log(jsCourse.missing?.value);

//展开运算符适合复制普通对象，但它只复制第一层，叫浅拷贝
const shallowCopy = { ...jsCourse };
shallowCopy.tags.push("javascript");
console.log(jsCourse.tags);//原对象的数组也被修改了

//structuredClone能复制嵌套对象和数组，属于深拷贝
const deepCopy = structuredClone(jsCourse);
deepCopy.tags.push("es2024");
console.log(jsCourse.tags);
console.log(deepCopy.tags);

//Object.keys、Object.values、Object.entries把对象转换成方便遍历的数组
console.log(Object.keys(jsCourse));
console.log(Object.entries(jsCourse.teacher));

//JS中的class本质上是构造对象和方法的语法糖，底层仍然有原型链
class StudyTask {
    //#表示私有字段，类外部不能直接读取或修改
    #completed = false;

    constructor(title, priority = "normal") {
        this.title = title;
        this.priority = priority;
    }

    complete() {
        this.#completed = true;
        return this;
    }

    get completed() {
        return this.#completed;
    }

    toString() {
        return `[${this.completed ? "已完成" : "未完成"}] ${this.title}`;
    }
}

const studyTask = new StudyTask("复习闭包", "high");
console.log(studyTask.toString());
studyTask.complete();
console.log(studyTask.toString());

//继承可以复用父类行为，但不要为了“用上继承”而把简单关系写复杂
class ExamTask extends StudyTask {
    constructor(title, examDate) {
        super(title, "high");
        this.examDate = examDate;
    }
}

console.log(new ExamTask("JavaScript期末考试", "2027-01-10"));


//六、值传递、引用、日期、Map、Set

console.log("========== 常用内置对象 ==========");

//基本类型的值复制后互不影响，对象复制变量后仍然指向同一块数据
let firstNumber = 1;
let secondNumber = firstNumber;
secondNumber = 2;
console.log(firstNumber, secondNumber);

const firstObject = { value: 1 };
const secondObject = firstObject;
secondObject.value = 2;
console.log(firstObject.value);

const now = new Date();
console.log(now.toISOString());

//Set自动去重，Map适合保存键值对，并且键不限于字符串
const uniqueTags = new Set(["js", "css", "js", "html"]);
console.log([...uniqueTags]);

const scoreMap = new Map([
    ["小林", 86],
    ["小周", 58],
]);
console.log(scoreMap.get("小林"));


//七、JSON、异常处理、输入校验

console.log("========== JSON与异常 ==========");

const courseJson = JSON.stringify(jsCourse, null, 2);
console.log(courseJson);
console.log(JSON.parse(courseJson).title);

//JSON只有对象、数组、字符串、数字、boolean和null，不能直接保存函数和undefined
//JSON.parse接收非法文本会抛错，所以来自网络和本地存储的JSON都要保护
console.log(parseJson('{"name":"zack"}', {}));
console.log(parseJson("不是合法JSON", { ok: false }));

class ValidationError extends Error {
    constructor(message, field) {
        super(message);
        this.name = "ValidationError";
        this.field = field;
    }
}

function validateCourseTitle(input) {
    const title = String(input ?? "").trim();
    if (title.length < 2) {
        throw new ValidationError("课程名称至少需要2个字符", "title");
    }
    return title;
}

try {
    validateCourseTitle("J");
} catch (error) {
    //catch里先判断错误类型，再决定给用户什么提示
    if (error instanceof ValidationError) {
        console.log(`${error.field}: ${error.message}`);
    } else {
        console.error("没有预料到的错误", error);
    }
} finally {
    //finally无论成功失败都会执行，常用于释放资源
    console.log("校验流程结束");
}

console.log(calculateGrade(92));
console.log(sortCoursesByScore(students).map((student) => student.name));


//八、异步编程、Promise、事件循环

console.log("========== 异步编程 ==========");

//setTimeout不会阻塞后面的代码，它会把回调交给事件循环等待执行
function wait(milliseconds) {
    return new Promise((resolve) => {
        setTimeout(resolve, milliseconds);
    });
}

async function loadStudyPlan() {
    console.log("1. 开始读取学习计划");
    await wait(10);
    console.log("2. 学习计划读取完成");
    return ["函数", "数组", "对象", "异步"];
}

//async函数永远返回Promise；await只暂停当前async函数，不会冻结整个程序
loadStudyPlan()
    .then((plan) => {
        console.log("3. 计划内容", plan);
    })
    .catch((error) => {
        console.error("读取失败", error);
    });

console.log("这段代码会先执行，因为上面的await在异步函数内部");

//Promise.all要求全部成功，任何一个失败就进入catch
Promise.all([wait(5), wait(10)])
    .then(() => console.log("两个异步任务都完成了"))
    .catch((error) => console.error(error));

//Promise.allSettled等待全部结束，并逐个告诉你是成功还是失败
Promise.allSettled([
    Promise.resolve("成功任务"),
    Promise.reject(new Error("失败任务")),
]).then((results) => console.log(results.map((result) => result.status)));


//九、模块化与测试

//core.js通过export提供函数，本文件通过import使用函数
//浏览器里必须用<script type="module">加载，Node里需要package.json声明"type":"module"
//打开终端执行npm test，会运行tests/core.test.js里的自动测试
//自动测试比只看console.log更可靠，因为它能明确判断结果是否等于预期值


//十、本科阶段还需要继续完成的项目训练

//1. 把浏览器里的TODO应用拆成数据层、界面层和存储层
//2. 使用fetch读取公开API，处理加载中、空数据、网络错误和超时
//3. 学习Promise并发控制、AbortController、分页和缓存
//4. 学习DOM事件冒泡、委托、表单校验和可访问性
//5. 学习浏览器调试、性能分析、内存泄漏排查和基础安全
//6. 学完这些后再进入React、Vue或者Node.js，基础会更稳



