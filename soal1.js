
const students = [
    { name: 'Ayu', score: 88 },
    { name: 'Budi', score: 52 },
    { name: 'Citra', score: 75 },
    { name: 'Dani', score: 45 },
    { name: 'Eka', score: 91 },
];

function mapScoreToGrade(score) {
    if (score >= 80) return 'A';
    if (score >= 70 && score < 80) return 'B';
    if (score >= 60 && score < 70) return 'C';
    if (score >= 50 && score < 60) return 'D';
    if (score < 50) return 'E';
}

function toLetterGrade(students) {



    const filterPassedStudent = students.filter((student) => {
        if (student.score >= 60) return student;
    }); //put your code here

    const calculateAverage = students.reduce((a, b) => a + b.score, 0) / students.length;

    console.log(mappedStudentWithScore);
    console.log(filterPassedStudent);
    console.log(calculateAverage);
}

function studentWithGrade(students) {
    const mappedStudentWithScore = students.map((student) => {
        return {
            ...student,
            grade: mapScoreToGrade(student.score)
        }
    }); // put your code here
    return mappedStudentWithScore;
}

function passedStudent(students) {

    const filterPassedStudent = students.filter((student) => {
        if (student.score >= 60) return student;
    }); //put your code here
    return filterPassedStudent;
}

function averageStudentScore(students) {

    const calculateAverage = students.reduce((a, b) => a + b.score, 0) / students.length;

    return calculateAverage;
}

module.exports = { averageStudentScore,studentWithGrade,passedStudent }