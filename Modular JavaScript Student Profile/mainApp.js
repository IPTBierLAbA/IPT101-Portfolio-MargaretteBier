import{ studentDetails, printSummary } from './studentModule.js'

const enrollmentMessage = printSummary(studentDetails, "Officialy Enrolled");
console.log(enrollmentMessage);