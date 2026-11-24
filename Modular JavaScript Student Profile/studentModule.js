export const studentRecord = {
    name: "Margarette Bier",
    id: "2026-6749",
    program: "BS Information Technology",
    yearLevel: "2nd Year",
    schoolYear: "2026-2027"
};

export function printSummary(student, status) {
     return `Student: ${student.name} | ID: ${student.id} | Program: ${student.program} | Status: ${status}`;
}
