/*import React, { useState } from 'react';

const DisplayCount = ({ state }) => {
  console.log('DisplayCount rendering...');
  return <p>Count: {state.count}</p>;
};

const DisplayText = ({ state }) => {
  console.log('DisplayText rendering...');
  return <p>Text: {state.text}</p>;
};

const App = () => {
  const [appState, setAppState] = useState({ count: 0, text: 'Hello World' });

  const incrementCount = () => {
    setAppState({
      ...appState,
      count: appState.count + 1,
    });
  };

  const updateText = () => {
    setAppState({
      ...appState,
      text: appState.text + '!',
    });
  };

  return (
    <div>
      <h1>Split Large State</h1>
      <button onClick={incrementCount}>Increment Count</button>
      <button onClick={updateText}>Update Text</button>
      <DisplayCount state={appState} />
      <DisplayText state={appState} />
    </div>
  );
};

export default App;
*/
import React, { useState, memo } from 'react';

const DisplayCount = memo(({ count }) => {
  console.log('DisplayCount rendering...');
  return <p>Count: {count}</p>;
});

const DisplayText = memo(({ text }) => {
  console.log('DisplayText rendering...');
  return <p>Text: {text}</p>;
});

const App = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('Hello World');

  const incrementCount = () => setCount(count + 1);
  const updateText = () => setText(text + "!");

  return (
    <div>
      <h1>Split Large State</h1>
      <button onClick={incrementCount}> Count</button>
      <button onClick={updateText}> Text</button>
      <DisplayCount count={count} />
      <DisplayText text={text} />
    </div>
  );
};

export default App;

