import UserProfile from "../Components/UserProfile";
import "./App.css";
import Counter from "../Components/Counter";
import ToggleButton from "../Components/ToggleButton";
import ToDoList from "../Components/ToDoList";
import LoginForm from "../Components/LoginForm";

function App() {
  return (
    <>
      <div>
        <h1>Hello world</h1>
        <br />
        <h2>
          Question 1 <br /> Create a new React class component called
          UserProfile. This component should receive two props, username (a
          string) and email (a string), and display them in a meaningful way
          within a JSX template.
        </h2>
        <hr />
        <h2>Answer 1</h2>
        <UserProfile
          username="Putt punjab da!"
          email="iamaMf#gbhru@dontmind.com"
        />
        <br />
        <h2>
          Question 2 <br /> Create a class-based component called Counter with
          an initial state value of count set to 0. Display the count value in
          the component. Implement two buttons, one to increment and one to
          decrement the count value when clicked.
        </h2>
        <hr />
        <h2>Answer 2</h2>
        <Counter />
        <br /> <br />
        <br />
        <h2>
          Question 3 <br /> Build a class-based component called ToggleButton.
          Initially, the component should display a button with the text "OFF."
          When the button is clicked, it should toggle between "ON" and "OFF"
          each time it's clicked.
        </h2>
        <hr />
        <h2>Answer 3</h2>
        <ToggleButton />
        <br /> <br />
        <br />
        <h2>
          Question 4 <br />
           Create a class-based component Todolist that manages a list
          of tasks. Implement an input field for adding new tasks, a button to
          add a task to the list, and a list displaying all tasks. Use state to
          manage the list of tasks and update it when a new task is added.
        </h2>
        <hr />
        <h2>Answer 4</h2>
        <ToDoList />
        <h2>
          Question 5 <br />
           Develop a class-based component called LoginForm with input
          fields for "username" and "password." Implement a form submission
          handler that logs the entered values to the console when the form is
          submitted.
        </h2>
        <hr />
        <h2>Answer 5</h2>
        <LoginForm />
      </div>
    </>
  );
}

export default App;
