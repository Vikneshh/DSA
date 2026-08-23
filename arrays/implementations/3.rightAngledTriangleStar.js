function rightAngleStar(n){
    for(let i=0;i<n;i++){
       let row=""
        for (let j = 0; j <=i; j++) {
            row+="* "
        }
        console.log(row)
    }
}

rightAngleStar(5)


// With numbers
function rightAngleStarWithNumbers(n){
    for(let i=1;i<=n;i++){
       let row=""
        for (let j = 1; j <=i; j++) {
            row+=j +" "
        }
        console.log(row)
    }
}

rightAngleStarWithNumbers(5);