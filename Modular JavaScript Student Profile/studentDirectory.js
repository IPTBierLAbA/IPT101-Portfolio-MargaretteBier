const studentRecord = {
    name: "Margarette Bier",
    id: "2026-6749",
    program: "BS Information Technology",
    yearLevel: "2nd Year",
    schoolYear: "2026-2027",

    getEnrollmentDetails(semester, campus) {
        return `[${this.schoolYear} | ${semester}] Student ${this.name} (ID: ${this.id}) - ${this.program}, ${this.yearLevel}, ${campus}`;
    }
};

console.log(studentRecord.getEnrollmentDetails("1st Semester", "Main Campus"));
