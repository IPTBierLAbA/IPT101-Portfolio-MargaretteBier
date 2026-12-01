export const book = {
    title: "Same as Ever",
    author: "Morgan Housel",
    year: 2008,

    displayBook() {
        return `Book Title: ${this.title} \nAuthor: ${this.author} \nYear Published: ${this.year}`;
    }
};

export const student = {
    name: "Margarette Bier",
    course: "BSIT",
    yearLevel: 2,

    displayStudent() {
        return `Student Name: ${this.name} \nCourse: ${this.course} \nYear Level: ${this.yearLevel}`;
    }
};