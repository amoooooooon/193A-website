// Increase the textarea font size when Bigger! is clicked.
function bigger() {
  document.getElementById("text").style.fontSize = "24pt";
}

// Apply or remove the three FancyShmancy styles.
function changeStyle() {
  const text = document.getElementById("text");
  const isFancy = document.getElementById("fancy").checked;

  text.style.fontWeight = isFancy ? "bold" : "normal";
  text.style.color = isFancy ? "blue" : "";
  text.style.textDecoration = isFancy ? "underline" : "none";
}

// Capitalize all text and suffix the last word of each period-ended sentence.
function moo() {
  const text = document.getElementById("text");
  const sentences = text.value.toUpperCase().split(".");

  for (let i = 0; i < sentences.length - 1; i++) {
    sentences[i] = sentences[i].replace(/(\S+)(\s*)$/, "$1-Moo$2");
  }

  text.value = sentences.join(".");
}
