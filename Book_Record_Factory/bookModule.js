export const sampleBook = {
  title: "Same as Ever",
  author: "Morgan Housel",
  year: 2008,
  getBookLabel() {
    return `"${this.title}" by ${this.author} (${this.year})`;
  },
};


export function createBook(title, author, year) {
  return {
    title,
    author,
    year,
    getBookLabel() {
      return `"${this.title}" by ${this.author} (${this.year})`;
    },
  };
}


