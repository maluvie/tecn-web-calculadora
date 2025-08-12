import React from 'react';
import ("./App.css");

function App() {
  return (
    <div className="App">
      <div class="calculadora__corpo">
            <div class="box mostrador">0.75</div>
            <div class="box numero ac">AC</div>
            <div class="box simbolo">/</div>
            <div class="box numero">7</div>
            <div class="box numero">8</div>
            <div class="box numero">9</div>
            <div class="box simbolo">*</div>
            <div class="box numero">4</div>
            <div class="box numero">5</div>
            <div class="box numero">6</div>
            <div class="box simbolo">-</div>
            <div class="box numero">1</div>
            <div class="box numero">2</div>
            <div class="box numero">3</div>
            <div class="box simbolo">+</div>
            <div class="box numero zero">0</div>
            <div class="box numero">.</div>
            <div class="box simbolo">=</div>
        </div>
    </div>
  );
}

export default App;
