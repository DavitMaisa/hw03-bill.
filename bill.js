// მეგობრები რესტორნის ანგარიშს ინაწილებენ.
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here

const share = (bill - leftover) / friends;

console.log("ჯამი:", bill);
console.log("ნაშთი:", leftover);
console.log("თითოეული მეგობრის მთელი წილი:", share);

if (friends % 2 === 0) {
  console.log("მეგობრების რაოდენობა ლუწია");
} else {
  console.log("მეგობრების რაოდენობა კენტია");
}

const canPayShare = wallet >= share && bill > 0;
console.log("საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია:", canPayShare);

// Number("ten") აჩვენებს NaN-ს, რადგან "ten" არასწორი რიცხვითი სტრიქონია და რიცხვად ვერ გარდაიქცევა.
console.log(Number("ten"));