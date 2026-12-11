"use client";
import {useState} from "react";

interface CourseType {
    code: string,
    name: string,
    credits: number,
    prereq: string[],
    enrolled: number,
}

const MAX_CREDITS = 17;
const MAX_SEATS = 40;
// Courses offered this semester
const offeredCourses = [
    {
        code: "CSC 2106",
        name: "Data Structure",
        credits: 3,
        prereq: ["CSC 1102"],
        enrolled: 38
    },
    {
        code: "CSC 2107", name: "Data Structure Lab", credits: 1, prereq:
            ["CSC 1102"], enrolled: 25
    },
    {
        code: "CSC 1205", name: "Object Oriented Programming 1", credits: 3, prereq:
            ["CSC 1102"], enrolled: 40
    },
    {
        code: "CSC 2209", name: "Computer Organization", credits: 3, prereq:
            ["CSC 1203"], enrolled: 39
    },
    {
        code: "MAT 2101", name: "Discrete Mathematics", credits: 3, prereq:
            ["MAT 1102"], enrolled: 20
    },
    {
        code: "CSC 2211", name: "Algorithms", credits: 3, prereq:
            ["CSC 2106"], enrolled: 30
    },
    {
        code: "CSC 3115", name: "Database Management System", credits: 3, prereq:
            ["CSC 2106"], enrolled: 22
    },
    {
        code: "CSC 4182", name: "Advanced Web Technology", credits: 3, prereq:
            ["CSC 3115"], enrolled: 40
    },
    {
        code: "ENG 2101", name: "English Writing Skills", credits: 3, prereq: [],
        enrolled: 35
    },
    {
        code: "PHY 1101", name: "Physics 1", credits: 3, prereq: [],
        enrolled: 12
    },
    {
        code: "BAE 2101", name: "Bangladesh Studies", credits: 2, prereq: [],
        enrolled: 10
    },
];

export default function OfferedCourses() {
    const [taken, setTaken] = useState(0)
    const [errmsg, setErrmsg] = useState("");

    const [selectedCourses, setSelectedCourses] = useState<CourseType[]>([]);

    const addCourse = (course: CourseType) => {
        if (taken + course.credits > MAX_CREDITS) {
            setErrmsg(`Cannot take ${course.code}. Exceeds maximum credits of ${MAX_CREDITS}.`);
        } else if (course.enrolled >= MAX_SEATS) {
            setErrmsg(`Cannot take ${course.code}. Course is full.`);
        } else {
            setTaken(taken + course.credits);
            setErrmsg("");
            setSelectedCourses([...selectedCourses, course]);
        }
    }

    const dropCourse = (course: CourseType) => {
        if (taken > 0) {
            setTaken(taken - course.credits);
            setErrmsg("");
            setSelectedCourses(selectedCourses.filter(c => c.code !== course.code));
        }
    }

    return (
        <div>
            <p>Total registered credits: {taken}</p>
            {
                offeredCourses.map(
                    (c: CourseType) =>
                        <div key={c.code}>
                            <h3>{c.code} - {c.name}</h3>
                            <p>Credits: {c.credits}</p>
                            <p>Prerequisites: {c.prereq.join(", ")}</p>
                            <p>Enrolled: {c.enrolled}/{MAX_SEATS}</p>
                            <button onClick={() => addCourse(c)}>Add</button>
                            <button onClick={() => dropCourse(c)}>Drop</button>
                            {errmsg.length > 0 && <p style={{color: "red"}}>{errmsg}</p>}
                        </div>
                )
            }
        </div>
    );
}

// {
//     code: "CSC 2106",
//         name: "Data Structure",
//     credits: 3,
//     prereq: ["CSC 1102"],
//     enrolled: 38
// },
function CourseTakeDrop(
    c: CourseType,
    addCourse: (course: CourseType) => void,
    dropCourse: (course: CourseType) => void,
    errmsg: string
) {
    return (
        <div key={c.code}>
            <h3>{c.code} - {c.name}</h3>
            <p>Credits: {c.credits}</p>
            <p>Prerequisites: {c.prereq.join(", ")}</p>
            <p>Enrolled: {c.enrolled}/{MAX_SEATS}</p>
            <button onClick={() => addCourse(c)}>Add</button>
            <button onClick={() => dropCourse(c)}>Drop</button>
            {errmsg.length > 0 && <p style={{color: "red"}}>{errmsg}</p>}
        </div>
    )
}