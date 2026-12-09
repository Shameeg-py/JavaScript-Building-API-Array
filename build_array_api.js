const API_BASE_URL = ('https://matthew-dean-brown.github.io/lifechoices_api/')

// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
async function emmptyArray() {  
 const response = await fetch(API_BASE_URL);
 const data = await response.json();

 const summaries = [];
 data.books.forEach((book) => {
  summaries.push({title: book.title, genre: book.genre});
 });
 console.log(`Book Summaries`, summaries);
}
emmptyArray()
// TODO: Use map() to build an array of member full names
async function memberNames() {
  const response = await fetch(API_BASE_URL);
  const data = await response.json();

const fullNames = data.members.map(
  (member)=> `${member.firstName} ${member.lastName}`
);
  console.log(`Member Full Names`, fullNames);
}
memberNames()

// TODO: Build an array of all the genres, with no duplicates
async function allGeners() {
  const response = await fetch(API_BASE_URL);
  const data = await response.json();
  
  const genre = [...new Set(data.books.map((book)=> book.genre))];
  console.log(`Genres`, genre);
}
allGeners()
// TODO: Build an array of the books that are out of stock (available is 0)
async function stockCount() {
  const response = await fetch(API_BASE_URL);
  const data = await response.json();
  
  const stock = data.books.filter((book)=> book.available === 0)
  console.log(`Out of Stock books`, stock);
}
stockCount()
// TODO: Build an array of overdue loans: not yet returned and due before today
async function getOverdueLoans() {
  const response = await fetch(API_BASE_URL);
  const data = await response.json();

  const today = new Date();
  const overdueLoans = data.loans.filter(
    (loan) => loan.returned === null && new Date(loan.due) < today
  );

  console.log(" Overdue Loans:", overdueLoans);
}
getOverdueLoans();
// TODO: Combine the members and loans to build an array of { name, totalLoans } objects

async function getMemberLoanSummary() {
  const response = await fetch(API_BASE_URL);
  const data = await response.json();

  const memberSummaries = data.members.map((member) => {
    const memberLoans = data.loans.filter(
      (loan) => loan.memberId === member.id
    );
    return {
      name: `${member.firstName} ${member.lastName}`,
      totalLoans: memberLoans.length,
    };
  });

  console.log(" Member Loan Summaries:", memberSummaries);
}
getMemberLoanSummary();

// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page

async function renderGenresToPage() {
  const response = await fetch(API_BASE_URL);
  const data = await response.json();

  const uniqueGenres = [...new Set(data.books.map((book) => book.genre))];
  const listElement = document.getElementById("genre-list");

  listElement.innerHTML = uniqueGenres
    .map((genre) => `<li>${genre}</li>`)
    .join("");
}
renderGenresToPage();

