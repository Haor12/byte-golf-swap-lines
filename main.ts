let inputText = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk: string) => {
  inputText += chunk;
});
process.stdin.on("end", () => {
  const lines = inputText.split("\n");
  const swapped = lines.map((line) =>
    line.replace(/(.)(.)/g, "$2$1")
  );
  process.stdout.write(swapped.join("\n"));
});
