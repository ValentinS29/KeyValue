<h1>⌨️ Key Value Viewer</h1>

<p>
  A simple web app that listens to keyboard events and displays key information in real time,
  including key values, physical key codes, ASCII values, and modifier key states.
</p>

<p>
  Built using <strong>vanilla JavaScript</strong>, HTML, and CSS as a Tier-1 learning project focused on keyboard events and DOM updates.
</p>

<hr />

<h2>📌 Features</h2>
<ul>
  <li>Logs <code>keydown</code> and <code>keyup</code> events</li>
  <li>Displays:
    <ul>
      <li><code>event.key</code></li>
      <li><code>event.code</code></li>
      <li>ASCII value (when applicable)</li>
    </ul>
  </li>
  <li>Handles special keys like <strong>Space</strong>, <strong>Enter</strong>, and <strong>Backspace</strong></li>
  <li>Live indicators for:
    <ul>
      <li>Alt</li>
      <li>Ctrl</li>
      <li>Shift</li>
      <li>Meta</li>
      <li>CapsLock</li>
    </ul>
  </li>
  <li>Prevents spam from held modifier keys</li>
  <li>Clean, minimal UI</li>
</ul>

<hr />

<h2>🧠 What This App Teaches</h2>
<ul>
  <li>Keyboard events (<code>keydown</code>, <code>keyup</code>)</li>
  <li>The difference between <code>key</code>, <code>code</code>, and ASCII values</li>
  <li>Handling modifier keys and key repeat behavior</li>
  <li>DOM manipulation without frameworks</li>
  <li>Debugging real browser behavior</li>
</ul>

<hr />

<h2>📁 Project Structure</h2>
<pre><code>KeyValue/
├── index.html
├── style.css
├── js/
│   └── main.js
├── README.md (or README.html)
└── .gitignore
</code></pre>

<hr />

<h2>🛠 How to Run Locally</h2>
<ol>
  <li>
    Clone the repository:
    <pre><code>git clone https://github.com/valentins29/KeyValue.git</code></pre>
  </li>
  <li>Open the folder in <strong>VS Code</strong></li>
  <li>
    Open <code>index.html</code> using:
    <ul>
      <li>VS Code Live Server extension, or</li>
      <li>directly in your browser</li>
    </ul>
  </li>
  <li>Focus the page and press any key</li>
</ol>

<hr />

<h2>🧪 Example Behavior</h2>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th align="left">Key Pressed</th>
      <th align="left">Output</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>a</code></td>
      <td><code>key="a", code="KeyA", ascii=97</code></td>
    </tr>
    <tr>
      <td><code>A</code></td>
      <td><code>key="A", code="KeyA", ascii=65</code></td>
    </tr>
    <tr>
      <td>Space</td>
      <td><code>key="Space", code="Space", ascii=32</code></td>
    </tr>
    <tr>
      <td>Enter</td>
      <td><code>key="Enter", code="Enter", ascii=N/A</code></td>
    </tr>
    <tr>
      <td>Shift (held)</td>
      <td>One log entry (no spam)</td>
    </tr>
  </tbody>
</table>

<hr />

<h2>📦 Tech Stack</h2>
<ul>
  <li>HTML5</li>
  <li>CSS3</li>
  <li>Vanilla JavaScript</li>
  <li>Git &amp; GitHub Pages</li>
</ul>
<p><em>No frameworks. No libraries.</em></p>

<hr />

<h2>✨ Notes</h2>
<p>
  This project is part of a personal learning journey through beginner app ideas.
  The focus is on <strong>clarity</strong>, <strong>correctness</strong>, and understanding browser behavior.
</p>
