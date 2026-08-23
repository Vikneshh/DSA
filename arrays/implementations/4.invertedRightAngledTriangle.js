function invertedRightAngledTriangle(n){
    for(let i=0;i<n;i++){
       let row=""
        for (let j = 1; j <=n-i; j++) {
            row+="* "
        }
        console.log(row)
    }
}

invertedRightAngledTriangle(5);


function invertedRightAngledTrianglewithNumbers(n){
    for(let i=0;i<n;i++){
       let row=""
        for (let j = 1; j <=n-i; j++) {
            row+=j +" "
        }
        console.log(row)
    }
}

invertedRightAngledTrianglewithNumbers(5);