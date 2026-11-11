import test from "node:test";
import assert from "node:assert/strict";

import {
    average,
    calculateGrade,
    createCounter,
    groupBy,
    parseJson,
    sortCoursesByScore,
} from "../core.js";

test("average会计算平均值", () => {
    assert.equal(average([80, 90, 100]), 90);
});

test("average拒绝空数组", () => {
    assert.throws(() => average([]), /非空数组/);
});

test("计数器通过闭包保存内部状态", () => {
    const counter = createCounter(1, 2);
    assert.equal(counter.increment(), 3);
    assert.equal(counter.increment(), 5);
    assert.equal(counter.decrement(), 3);
});

test("成绩边界会返回正确等级", () => {
    assert.equal(calculateGrade(60), "及格");
    assert.equal(calculateGrade(89), "良好");
    assert.equal(calculateGrade(90), "优秀");
    assert.throws(() => calculateGrade(101), /0到100/);
});

test("groupBy按回调结果分类", () => {
    const result = groupBy([1, 2, 3, 4], (number) => (number % 2 === 0 ? "偶数" : "奇数"));
    assert.deepEqual(result, {
        奇数: [1, 3],
        偶数: [2, 4],
    });
});

test("非法JSON会返回默认值", () => {
    assert.deepEqual(parseJson("not-json", { ok: false }), { ok: false });
});

test("排序函数不会修改原数组", () => {
    const courses = [
        { name: "A", score: 70 },
        { name: "B", score: 90 },
    ];
    const sorted = sortCoursesByScore(courses);

    assert.equal(sorted[0].name, "B");
    assert.equal(courses[0].name, "A");
});

