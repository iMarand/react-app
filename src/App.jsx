import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
	const [meaning, updateMeanings] = useState([]);

	useEffect(() => {
		axios.get("https://api.dictionaryapi.dev/api/v2/entries/en/hello").then(response => {
			if(response.status === 200) {
				updateMeanings([...meaning, response.data[0]]);
			}
		}).catch((err) => {
			console.error(err);
		})
	}, [])


	return (
		<>
			{meaning[0] ? 
				<ul>
					Hi
					{meaning[0].meanings.map((mean, index) => {
						return <p key={index}>{mean.definitions[0].definition}</p>
					})}
				</ul>
				: 
				<h2>Loading...</h2>
			}
		</>
	)
}

export default App
