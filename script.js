const container = document.getElementById('button-container');
const output = document.getElementById('output');

// Event delegation: listen on parent <div>
container.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    output.textContent = `You clicked: ${e.target.textContent}`;
  }
});
