const textElement = document.getElementById("animated-text");
const words = [
  "Hi There...",
  "Welcome to My Channel!",
  "Learn Coding with Fun!",
  "Subscribe for More Tutorials!",
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100; // Typing speed in milliseconds
const pauseDuration = 1500; // Pause after each word

function type() {
  const currentWord = words[wordIndex];
  textElement.textContent = isDeleting
    ? currentWord.slice(0, charIndex--)
    : currentWord.slice(0, charIndex++);

  // If the word is fully typed out
  if (!isDeleting && charIndex === currentWord.length + 1) {
    isDeleting = true;
    setTimeout(type, pauseDuration); // Pause at the end of each word
  } else if (isDeleting && charIndex === 0) {
    // Move to the next word once deletion is complete
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length; // Loop through words
    setTimeout(type, typingSpeed);
  } else {
    // Continue typing or deleting
    setTimeout(type, isDeleting ? typingSpeed / 2 : typingSpeed);
  }
}

// Start the typing effect
document.addEventListener("DOMContentLoaded", type);
