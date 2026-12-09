const express = require('express')
const app = express()
const port = 3000
const config = {
	host: 'db',
	user: 'root',
	password: 'root',
	database: 'desafiodb',
    allowPublicKeyRetrieval: true
}
const mysql = require('mysql2')
const connection = mysql.createConnection(config)


const nomes = [
    'Rafael', 'Pedro', 'Amanda', 'Daniel', 'Lucas',
    'Mariana', 'Gabriel', 'Juliana', 'Felipe', 'Camila',
    'Bruno', 'Fernanda', 'Gustavo', 'Patrícia', 'André',
    'Beatriz', 'Ricardo', 'Larissa', 'Eduardo', 'Carolina',
    'Marcelo', 'Renata', 'Thiago', 'Isabela', 'Leonardo',
    'Vanessa', 'Rodrigo', 'Letícia', 'Matheus', 'Ana'
]

const header_pagina = '<h1>Full Cycle Rocks!</h1>'

app.get('/', (req,res) => {

	const nome = nomes[Math.floor(Math.random() * nomes.length)]
	const sql = 'INSERT INTO people (name) VALUES (?)'
	connection.query(sql, [nome], (err) => {
		if (err) return res.status(500).send(err.message)

		connection.query('SELECT name FROM people ORDER BY id', (err, results) => {
	    	if (err) return res.status(500).send(err.message)
    		output = '<ul>' +
        		results.map(person => `<li>${person.name}</li>`).join('') +
        	'</ul>'

			res.send(header_pagina + output)
		})

	})

})


app.listen(port, ()=>{
	console.log('Rodando na porta ' + port)
})