const friends = ["Mago", "Poly", "Kiwi", "Ajax"]
let string = ''
for (let i = 0; i < friends.length; i += 1){
    if (i < friends.length - 1) {
    string = string + friends[i] + ","
    }
    else {
        string= string+friends[i]
    }
}
console.log(string);

console.log(friends.join(','))

const cards = ['card1', 'card2', 'card3', 'card4', 'card5']
const cardToRemove = 'card3'
cards.splice(cards.indexOf("card3"), 1)
console.log(cards);


const cardToInsert = 'card6'
cards.splice(5, 0, cardToInsert)
console.log(cards)

const cardToUpdate = 'card4'
cards.splice(2, 1, cardToUpdate)
console.log(cards);

