import "./App.sass";

function App() {
  return (
    <form className="form">
      <div className="formGroup">
        <input type="text" placeholder="First Name" />
      </div>
      <div className="formGroup">
        <input type="text" placeholder="Last Name" />
      </div>
      <div className="formGroup">
        <input type="email" placeholder="Email Address" />
      </div>
      <div className="formGroup">
        <input type="password" placeholder="Password" />
      </div>
      <button>CLAIM YOUR FREE TRIAL</button>
    </form>
  );
}

export default App;
