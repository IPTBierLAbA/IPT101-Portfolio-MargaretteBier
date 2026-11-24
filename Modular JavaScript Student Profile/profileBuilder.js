function createStudentProfile(name, id, program, yearLevel, schoolYear) {
    return {
        name: name,
        id: id,
        program: program,
        yearLevel: yearLevel,
        schoolYear: schoolYear
    };
}

const myProfile = createStudentProfile(
    "Margarette Bier",
    6749,
    "BS Information Technology",
    "2nd Year",
    "2026-2027"
);

console.log(myProfile);