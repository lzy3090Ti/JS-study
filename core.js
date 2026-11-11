//这里放不依赖页面的纯函数，浏览器和Node测试都可以复用
//纯函数的意思：相同输入得到相同输出，并且不偷偷修改外部数据

export function sum(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

export function average(numbers) {
    if (!Array.isArray(numbers) || numbers.length === 0) {
        throw new TypeError("average需要一个非空数组");
    }
    return sum(...numbers) / numbers.length;
}

export function createCounter(initialValue = 0, step = 1) {
    if (!Number.isFinite(initialValue) || !Number.isFinite(step)) {
        throw new TypeError("计数器和步长必须是有限数字");
    }

    //count只在createCounter内部可见，外部只能通过返回的方法操作它
    //这就是闭包最常见的实际用途：隐藏状态并提供受控入口
    let count = initialValue;

    return {
        increment() {
            count += step;
            return count;
        },
        decrement() {
            count -= step;
            return count;
        },
        getValue() {
            return count;
        },
    };
}

export function calculateGrade(score) {
    if (typeof score !== "number" || Number.isNaN(score)) {
        throw new TypeError("成绩必须是数字");
    }
    if (score < 0 || score > 100) {
        throw new RangeError("成绩必须在0到100之间");
    }
    if (score >= 90) return "优秀";
    if (score >= 80) return "良好";
    if (score >= 70) return "中等";
    if (score >= 60) return "及格";
    return "不及格";
}

export function groupBy(items, getKey) {
    if (!Array.isArray(items) || typeof getKey !== "function") {
        throw new TypeError("groupBy需要数组和分类函数");
    }

    return items.reduce((groups, item) => {
        const key = getKey(item);
        groups[key] ??= [];
        groups[key].push(item);
        return groups;
    }, {});
}

export function parseJson(text, fallback = null) {
    try {
        return JSON.parse(text);
    } catch (error) {
        //这里不把非法JSON当成程序崩溃，而是交给调用者一个可预测的默认值
        console.warn("JSON解析失败", error.message);
        return fallback;
    }
}

export function sortCoursesByScore(courses) {
    if (!Array.isArray(courses)) {
        throw new TypeError("sortCoursesByScore需要数组");
    }

    //先复制再排序，避免sort直接修改传入的数组
    return [...courses].sort((left, right) => right.score - left.score);
}

