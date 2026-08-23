function mirroredRightAngleTriangle(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (j = 0; j < n - i; j++) {
      row += " ";
    }
    for (k = 0; k < i; k++) {
      row += "*";
    }
    console.log(row);
  }
}

mirroredRightAngleTriangle(5);
