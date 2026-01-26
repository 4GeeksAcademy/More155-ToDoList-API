import React from "react";
import ToDoList from "./ToDoList";
//include images into your bundle

//create your first component
const Home = () => {
	return (
		<>
		<div className="text-center">
			<h1>todos</h1>
            <ToDoList />
		</div>
		</>
		
	);
};

export default Home;