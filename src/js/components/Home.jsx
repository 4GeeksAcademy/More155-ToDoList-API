import React from "react";
import ToDoList from "./ToDoList";
import ContactForm from "./ContactForm";

//create your first component
const Home = () => {
	return (
		<>
		<div className="text-center">
			<h1>todos</h1>
            <ToDoList />
			<ContactForm />
		</div>
		</>
		
	);
};

export default Home;