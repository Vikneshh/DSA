function binaryRightAngledTriangle(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      j % 2 != 0 ? (row += "1 ") : (row += "0 ");
    }
    console.log(row);
  }
}

binaryRightAngledTriangle(5);

function binaryRightAngledTriangleVariation(n) {
  let toggle = 1;
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      if (toggle == 1) {
        row += "1 ";
        toggle = 0;
      } else {
        row += "0 ";
        toggle = 1;
      }
    }
    console.log(row);
  }
}

binaryRightAngledTriangleVariation(5);
